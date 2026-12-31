/**
 * Shared events data for the public site and Admin Studio.
 * Storage key bumped to v2 so browsers load the refreshed copy cleanly.
 */

export type EventKind = "upcoming" | "past";

export interface ClubEvent {
  id: string;
  title: string;
  kind: EventKind;
  /** Short category shown on the card, for example WORKSHOP. */
  label: string;
  /** ISO date (YYYY-MM-DD), or empty while awaiting final date confirmation. */
  date: string;
  /** Human readable date label shown on the card. */
  dateLabel: string;
  place: string;
  summary: string;
  /** Photo path or data URL from an admin upload, or null for no photo. */
  image: string | null;
  visible: boolean;
}

export const EVENTS_STORAGE_KEY = "csec-astu-published-events-v2";

export const SEED_EVENTS: ClubEvent[] = [
  {
    id: "seed-systems-clinic",
    title: "Systems Architecture & Cloud Clinic",
    kind: "upcoming",
    label: "WORKSHOP",
    date: "",
    dateLabel: "Semester Schedule",
    place: "ASTU LAB",
    summary:
      "Practical technical session led by division mentors covering backend architecture, deployment reliability, and team code review standards.",
    image: null,
    visible: true,
  },
  {
    id: "seed-annual-hackathon",
    title: "ASTU Annual Engineering Hackathon",
    kind: "upcoming",
    label: "HACKATHON",
    date: "",
    dateLabel: "Annual Flagship",
    place: "MAIN HALL",
    summary:
      "A 48-hour build sprint bringing student divisions and industry judges together to deliver working prototypes for regional technology challenges.",
    image: null,
    visible: true,
  },
  {
    id: "seed-etcpc-national-round",
    title: "ETCPC National Round at ASTU",
    kind: "past",
    label: "CONTEST",
    date: "",
    dateLabel: "National Archive",
    place: "ASTU",
    summary:
      "University teams from across Ethiopia competed on campus in the collegiate programming contest serving as the national pathway toward ICPC.",
    image: "/images/etcpc-contest.jpg",
    visible: true,
  },
  {
    id: "seed-cp-bootcamp",
    title: "Competitive Programming Bootcamp",
    kind: "past",
    label: "TRAINING",
    date: "",
    dateLabel: "Division Cohort",
    place: "ASTU LAB",
    summary:
      "Focused algorithm training series preparing incoming members and contest candidates for mock qualifiers and national rounds.",
    image: "/images/club-session.jpg",
    visible: true,
  },
];

export function cloneEvents(events: ClubEvent[]): ClubEvent[] {
  return events.map((event) => ({ ...event }));
}

function isClubEvent(value: unknown): value is ClubEvent {
  if (typeof value !== "object" || value === null) return false;
  const e = value as Record<string, unknown>;
  return (
    typeof e.id === "string" &&
    typeof e.title === "string" &&
    (e.kind === "upcoming" || e.kind === "past") &&
    typeof e.label === "string" &&
    typeof e.date === "string" &&
    typeof e.dateLabel === "string" &&
    typeof e.place === "string" &&
    typeof e.summary === "string" &&
    (typeof e.image === "string" || e.image === null) &&
    typeof e.visible === "boolean"
  );
}

export function parseEvents(value: unknown): ClubEvent[] | null {
  if (!Array.isArray(value)) return null;
  if (!value.every(isClubEvent)) return null;
  return cloneEvents(value);
}

export function loadPublishedEvents(): ClubEvent[] | null {
  try {
    const raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) return null;
    return parseEvents(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function savePublishedEvents(events: ClubEvent[]): void {
  window.localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
}

export function clearPublishedEvents(): void {
  try {
    window.localStorage.removeItem(EVENTS_STORAGE_KEY);
  } catch {
    // Storage unavailable; seed events are used as fallback.
  }
}

export function getPublicEvents(): ClubEvent[] {
  const events = loadPublishedEvents() ?? cloneEvents(SEED_EVENTS);
  return events.filter((event) => event.visible);
}

export function formatDateLabel(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return "Schedule TBA";
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function newEventId(): string {
  return `event-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
