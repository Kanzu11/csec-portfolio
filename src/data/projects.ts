/**
 * Shared projects data layer for Home, Work & Divisions, and Admin Studio.
 * Uses localStorage persistence identical to events.ts so non-coders can
 * edit or add club projects without touching code.
 */

export interface ClubProject {
  id: string;
  title: string;
  division: string;
  status: string;
  summary: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  featured?: boolean;
  image?: string | null;
  visible: boolean;
}

export const PROJECTS_STORAGE_KEY = "csec-astu-published-projects-v1";

export const SEED_PROJECTS: ClubProject[] = [
  {
    id: "colleges-astu",
    title: "colleges.astu.edu.et",
    division: "Development",
    status: "LIVE UNIVERSITY PLATFORM",
    summary:
      "Academic departments needed a unified, accessible digital directory. CSEC ASTU members engineered a fast web portal serving university colleges and students across Adama Science and Technology University.",
    stack: ["TypeScript", "React / Next.js", "Campus Infra"],
    href: "https://colleges.astu.edu.et",
    linkLabel: "Visit Live Platform",
    featured: true,
    image: "/images/club-session.jpg",
    visible: true,
  },
  {
    id: "meri-ai",
    title: "Meri AI",
    division: "AI and Data",
    status: "MEMBER INITIATIVE",
    summary:
      "Built by CSEC ASTU members exploring applied AI tooling. Detailed technical write-up and repository links can be published directly from the Admin Studio.",
    stack: ["Member Build", "AI & Data"],
    visible: true,
  },
  {
    id: "campusfix",
    title: "CampusFix",
    division: "Development",
    status: "MEMBER INITIATIVE",
    summary:
      "Built by CSEC ASTU members focused on campus workflows. Detailed technical write-up and repository links can be published directly from the Admin Studio.",
    stack: ["Member Build", "Development"],
    visible: true,
  },
  {
    id: "qesem",
    title: "Qesem",
    division: "Development",
    status: "MEMBER INITIATIVE",
    summary:
      "Built by CSEC ASTU members in open division cohorts. Detailed technical write-up and repository links can be published directly from the Admin Studio.",
    stack: ["Member Build", "Club Cohort"],
    visible: true,
  },
  {
    id: "hackscore-ai",
    title: "HackScore-AI",
    division: "AI and Data",
    status: "MEMBER INITIATIVE",
    summary:
      "Built by CSEC ASTU members for hackathon and evaluation experiments. Detailed technical write-up and repository links can be published directly from the Admin Studio.",
    stack: ["Member Build", "AI & Data"],
    visible: true,
  },
];

export function cloneProjects(projects: ClubProject[]): ClubProject[] {
  return projects.map((project) => ({ ...project, stack: [...project.stack] }));
}

function isClubProject(value: unknown): value is ClubProject {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "string" &&
    typeof p.title === "string" &&
    typeof p.division === "string" &&
    typeof p.status === "string" &&
    typeof p.summary === "string" &&
    Array.isArray(p.stack) &&
    p.stack.every((item) => typeof item === "string") &&
    typeof p.visible === "boolean"
  );
}

export function parseProjects(value: unknown): ClubProject[] | null {
  if (!Array.isArray(value)) return null;
  if (!value.every(isClubProject)) return null;
  return cloneProjects(value);
}

export function loadPublishedProjects(): ClubProject[] | null {
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return null;
    return parseProjects(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function savePublishedProjects(projects: ClubProject[]): void {
  window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
}

export function clearPublishedProjects(): void {
  try {
    window.localStorage.removeItem(PROJECTS_STORAGE_KEY);
  } catch {
    // Ignore storage unavailable errors.
  }
}

export function getPublicProjects(): ClubProject[] {
  const list = loadPublishedProjects() ?? cloneProjects(SEED_PROJECTS);
  return list.filter((p) => p.visible);
}

export function newProjectId(): string {
  return `project-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
