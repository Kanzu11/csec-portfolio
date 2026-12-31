import { Prisma, type Event, type PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import type { Content, EventInput } from "./events.schema.js";

const dateLabelFor = (date: string) =>
  date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Schedule TBA";

const liveContent = (e: Event): Content => ({
  title: e.title,
  kind: e.kind as Content["kind"],
  label: e.label as Content["label"],
  date: e.date ? e.date.toISOString().slice(0, 10) : "",
  dateLabel: e.dateLabel,
  place: e.place,
  summary: e.summary,
  image: e.imageUrl,
});

/** Turns API content into database columns. */
const columns = ({ date, image, dateLabel, ...rest }: Content) => ({
  ...rest,
  date: date ? new Date(date) : null,
  dateLabel: dateLabel || dateLabelFor(date),
  imageUrl: image,
});

/** Content including any unpublished edits. */
const latest = (e: Event): Content => ({ ...liveContent(e), ...(e.draft as Partial<Content> | null) });

const toPublic = (e: Event, content = liveContent(e)) => ({
  id: e.id,
  ...content,
  visible: e.visible,
  sortOrder: e.sortOrder,
  createdAt: e.createdAt,
  updatedAt: e.updatedAt,
});

const toAdmin = (e: Event) => ({
  ...toPublic(e, latest(e)),
  publishedAt: e.publishedAt,
  hasDraft: e.draft !== null,
});

export function eventsService(db: PrismaClient) {
  const find = async (id: string) => {
    const event = await db.event.findUnique({ where: { id } });
    if (!event) throw new AppError(404, "NOT_FOUND", "Event not found.");
    return event;
  };

  const nextSortOrder = async () => {
    const { _max } = await db.event.aggregate({ _max: { sortOrder: true } });
    return (_max.sortOrder ?? -1) + 1;
  };

  /** Published events keep the live version until publish; unpublished ones are edited in place. */
  const save = async (event: Event, changes: Partial<EventInput>) => {
    const { visible, ...edits } = changes;
    let data: Prisma.EventUpdateInput = { visible };

    if (Object.keys(edits).length > 0) {
      const next = { ...latest(event), ...edits };
      if (edits.date !== undefined && edits.dateLabel === undefined) next.dateLabel = dateLabelFor(next.date);
      next.dateLabel ||= dateLabelFor(next.date);
      data = event.publishedAt ? { ...data, draft: next } : { ...data, ...columns(next) };
    }
    return toAdmin(await db.event.update({ where: { id: event.id }, data }));
  };

  return {
    async listPublic(kind?: string) {
      const events = await db.event.findMany({
        where: { visible: true, publishedAt: { not: null }, kind },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      return events.map((e) => toPublic(e));
    },

    async listAdmin(filter: { kind?: string; visible?: string; q?: string }) {
      const events = await db.event.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
      const q = filter.q?.toLowerCase();
      // Filtered here so that unpublished edits are searched too.
      return events
        .map(toAdmin)
        .filter(
          (e) =>
            (!filter.kind || e.kind === filter.kind) &&
            (!filter.visible || String(e.visible) === filter.visible) &&
            (!q || `${e.title} ${e.place} ${e.label}`.toLowerCase().includes(q)),
        );
    },

    async create({ visible, ...content }: EventInput) {
      const event = await db.event.create({
        data: { ...columns(content), visible, sortOrder: await nextSortOrder() },
      });
      return toAdmin(event);
    },

    async update(id: string, changes: Partial<EventInput>) {
      return save(await find(id), changes);
    },

    async publish(id: string) {
      const event = await find(id);
      const updated = await db.event.update({
        where: { id },
        data: { ...columns(latest(event)), draft: Prisma.DbNull, publishedAt: new Date() },
      });
      return toAdmin(updated);
    },

    async discardDraft(id: string) {
      await find(id);
      return toAdmin(await db.event.update({ where: { id }, data: { draft: Prisma.DbNull } }));
    },

    async remove(id: string) {
      await find(id);
      await db.event.delete({ where: { id } });
    },

    async reorder(orderedIds: string[]) {
      const existing = new Set((await db.event.findMany({ select: { id: true } })).map((e) => e.id));
      const sent = new Set(orderedIds);
      const complete =
        sent.size === orderedIds.length && sent.size === existing.size && orderedIds.every((id) => existing.has(id));
      if (!complete) throw new AppError(400, "VALIDATION_ERROR", "orderedIds must list every event exactly once.");

      await db.$transaction(
        orderedIds.map((id, sortOrder) => db.event.update({ where: { id }, data: { sortOrder } })),
      );
    },

    /** Upserts as drafts. Never deletes, publishes or changes visibility of existing events. */
    async importMany(items: (EventInput & { id: string })[]) {
      let created = 0;
      let updated = 0;
      for (const { id, visible, ...content } of items) {
        const event = await db.event.findUnique({ where: { id } });
        if (event) {
          await save(event, content);
          updated += 1;
        } else {
          await db.event.create({
            data: { id, ...columns(content), visible, sortOrder: await nextSortOrder() },
          });
          created += 1;
        }
      }
      return { created, updated };
    },
  };
}
