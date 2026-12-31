/**
 * Shared events data for the public site and Admin Studio.
 * Published updates save in localStorage under EVENTS_STORAGE_KEY so
 * non-coders can preview and publish changes instantly in this browser.
 */

export type EventKind = "upcoming" | "past";

export interface ClubEvent {
  id: string;
  title: string;
  kind: EventKind;
  /** Short category shown on the card, for example WORKSHOP. */
  label: string;
  /** ISO date (YYYY-MM-DD), or empty while waiting for final schedule confirmation. */
  date: string;
  /** Human readable date label shown on the card. */
  dateLabel: string;
  place: string;
  summary: string;
  /** Photo path or data URL from an admin upload, or null for no photo. */
  image: string | null;
  visible: boolean;
}

export const EVENTS_STORAGE_KEY = "csec-astu-published-events-v1";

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
      "Hands-on technical session led by division mentors covering backend systems, deployments, and team code review habits.",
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
      "48-hour build sprint bringing together ASTU divisions and industry judges around campus and regional technology challenges.",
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
      "University teams from across Ethiopia competed on campus in the collegiate programming contest pathway toward ICPC.",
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
      "Intensive algorithm training series preparing incoming members and contest candidates for mock qualifiers.",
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

/** Parse and validate an unknown value as an events list, or return null. */
export function parseEvents(value: unknown): ClubEvent[] | null {
  if (!Array.isArray(value)) return null;
  if (!value.every(isClubEvent)) return null;
  return cloneEvents(value);
}

/** Published events saved by Admin Studio in this browser, or null. */
export function loadPublishedEvents(): ClubEvent[] | null {
  try {
    const raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) return null;
    return parseEvents(JSON.parse(raw));
  } catch {
    return null;
  }
}

/** Save the published list. Throws if browser storage is full. */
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

/** Events the public site shows: published list if present, else the seed. */
export function getPublicEvents(): ClubEvent[] {
  const events = loadPublishedEvents() ?? cloneEvents(SEED_EVENTS);
  return events.filter((event) => event.visible);
}

/** Format an ISO date (YYYY-MM-DD) as a readable label, for example 14 February 2027. */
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
