import { Prisma, type Project, type PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import type { Content, ProjectInput } from "./projects.schema.js";

const liveContent = (p: Project): Content => ({
  title: p.title,
  division: p.division as Content["division"],
  status: p.status,
  summary: p.summary,
  stack: p.stack,
  href: p.href,
  linkLabel: p.linkLabel,
  featured: p.featured,
  image: p.imageUrl,
});

const columns = ({ image, ...rest }: Content) => ({ ...rest, imageUrl: image });

/** Content including any unpublished edits. */
const latest = (p: Project): Content => ({ ...liveContent(p), ...(p.draft as Partial<Content> | null) });

const toPublic = (p: Project, content = liveContent(p)) => ({
  id: p.id,
  ...content,
  visible: p.visible,
  sortOrder: p.sortOrder,
  createdAt: p.createdAt,
  updatedAt: p.updatedAt,
});

const toAdmin = (p: Project) => ({
  ...toPublic(p, latest(p)),
  publishedAt: p.publishedAt,
  hasDraft: p.draft !== null,
});

const order: Prisma.ProjectOrderByWithRelationInput[] = [
  { featured: "desc" },
  { sortOrder: "asc" },
  { createdAt: "asc" },
];

export function projectsService(db: PrismaClient) {
  const find = async (id: string) => {
    const project = await db.project.findUnique({ where: { id } });
    if (!project) throw new AppError(404, "NOT_FOUND", "Project not found.");
    return project;
  };

  const nextSortOrder = async () => {
    const { _max } = await db.project.aggregate({ _max: { sortOrder: true } });
    return (_max.sortOrder ?? -1) + 1;
  };

  /** Published projects keep the live version until publish; unpublished ones are edited in place. */
  const save = async (project: Project, changes: Partial<ProjectInput>) => {
    const { visible, ...edits } = changes;
    let data: Prisma.ProjectUpdateInput = { visible };

    if (Object.keys(edits).length > 0) {
      const next = { ...latest(project), ...edits };
      data = project.publishedAt ? { ...data, draft: next } : { ...data, ...columns(next) };
    }
    return toAdmin(await db.project.update({ where: { id: project.id }, data }));
  };

  return {
    async listPublic(division?: string) {
      const projects = await db.project.findMany({
        where: { visible: true, publishedAt: { not: null }, division },
        orderBy: order,
      });
      return projects.map((p) => toPublic(p));
    },

    async listAdmin(filter: { division?: string; visible?: string; q?: string }) {
      const projects = await db.project.findMany({ orderBy: order });
      const q = filter.q?.toLowerCase();
      return projects
        .map(toAdmin)
        .filter(
          (p) =>
            (!filter.division || p.division === filter.division) &&
            (!filter.visible || String(p.visible) === filter.visible) &&
            (!q || `${p.title} ${p.division} ${p.status}`.toLowerCase().includes(q)),
        );
    },

    async create({ visible, ...content }: ProjectInput) {
      const project = await db.project.create({
        data: { ...columns(content), visible, sortOrder: await nextSortOrder() },
      });
      return toAdmin(project);
    },

    async update(id: string, changes: Partial<ProjectInput>) {
      return save(await find(id), changes);
    },

    async publish(id: string) {
      const project = await find(id);
      const updated = await db.project.update({
        where: { id },
        data: { ...columns(latest(project)), draft: Prisma.DbNull, publishedAt: new Date() },
      });
      return toAdmin(updated);
    },

    async discardDraft(id: string) {
      await find(id);
      return toAdmin(await db.project.update({ where: { id }, data: { draft: Prisma.DbNull } }));
    },

    async remove(id: string) {
      await find(id);
      await db.project.delete({ where: { id } });
    },

    async reorder(orderedIds: string[]) {
      const existing = new Set((await db.project.findMany({ select: { id: true } })).map((p) => p.id));
      const complete =
        new Set(orderedIds).size === orderedIds.length &&
        orderedIds.length === existing.size &&
        orderedIds.every((id) => existing.has(id));
      if (!complete) throw new AppError(400, "VALIDATION_ERROR", "orderedIds must list every project exactly once.");

      await db.$transaction(
        orderedIds.map((id, sortOrder) => db.project.update({ where: { id }, data: { sortOrder } })),
      );
    },

    /** Upserts as drafts. Never deletes, publishes or changes visibility of existing projects. */
    async importMany(items: (ProjectInput & { id: string })[]) {
      let created = 0;
      let updated = 0;
      for (const { id, visible, ...content } of items) {
        const project = await db.project.findUnique({ where: { id } });
        if (project) {
          await save(project, content);
          updated += 1;
        } else {
          await db.project.create({
            data: { id, ...columns(content), visible, sortOrder: await nextSortOrder() },
          });
          created += 1;
        }
      }
      return { created, updated };
    },
  };
}
