/**
 * Shared projects data layer for Home, Work & Divisions, and Admin Studio.
 * Storage key bumped to v2 so browsers load the updated project copy cleanly.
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

export const PROJECTS_STORAGE_KEY = "csec-astu-published-projects-v2";

export const SEED_PROJECTS: ClubProject[] = [
  {
    id: "colleges-astu",
    title: "colleges.astu.edu.et",
    division: "Development",
    status: "LIVE UNIVERSITY PLATFORM",
    summary:
      "Unified academic portal engineered for Adama Science and Technology University, giving prospective students, faculty, and departments fast access to college programs and institutional directories.",
    stack: ["TypeScript", "React", "Next.js", "University Infrastructure"],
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
    status: "APPLIED AI",
    summary:
      "Academic and technical pathway assistant developed by club engineers to help university students navigate coursework, study resources, and specialization tracks.",
    stack: ["Python", "LLM Workflows", "React", "TypeScript"],
    visible: true,
  },
  {
    id: "campusfix",
    title: "CampusFix",
    division: "Development",
    status: "CAMPUS OPERATIONS",
    summary:
      "Digital facility and maintenance reporting platform built for university halls and laboratories, streamlining how student issue reports reach campus operations teams.",
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    visible: true,
  },
  {
    id: "qesem",
    title: "Qesem",
    division: "Development",
    status: "PEER LEARNING",
    summary:
      "Structured peer-learning and study archive connecting ASTU engineering cohorts with curated problem sets, division lecture notes, and mentorship resources.",
    stack: ["TypeScript", "Next.js", "REST API", "PostgreSQL"],
    visible: true,
  },
  {
    id: "hackscore-ai",
    title: "HackScore-AI",
    division: "AI and Data",
    status: "EVENT TOOLING",
    summary:
      "Rubric evaluation and live scoring utility built for campus hackathons, helping technical judges record structured feedback and tabulate team rankings reliably.",
    stack: ["Python", "FastAPI", "React", "TypeScript"],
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
