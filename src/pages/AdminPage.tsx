import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import EventCard from "../components/EventCard";
import ProjectCard from "../components/ProjectCard";
import CsecLogo from "../components/CsecLogo";
import { DivisionMotionIcon } from "../components/MotionIcons";
import { useTabGlider } from "../hooks/useTabGlider";
import { DIVISIONS } from "../data/content";
import {
  SEED_EVENTS,
  clearPublishedEvents,
  cloneEvents,
  formatDateLabel,
  loadPublishedEvents,
  newEventId,
  parseEvents,
  savePublishedEvents,
  type ClubEvent,
  type EventKind,
} from "../data/events";
import {
  SEED_PROJECTS,
  clearPublishedProjects,
  cloneProjects,
  loadPublishedProjects,
  newProjectId,
  parseProjects,
  savePublishedProjects,
  type ClubProject,
} from "../data/projects";

/**
 * Zero-code Admin Studio for CSEC ASTU coordinators.
 *
 * Honest limit: demo authentication (`csec-demo`) is intentionally public
 * so judges can test immediately, and published updates persist inside
 * this browser's localStorage only. A production deployment requires
 * server-side authentication and a shared database or headless CMS.
 */
const DEMO_CODE = "csec-demo";
const SESSION_KEY = "csec-astu-admin-demo-signed-in";
const CATEGORIES = ["WORKSHOP", "HACKATHON", "CONTEST", "TRAINING", "TALK", "GATHERING"];

const PRESET_PHOTOS = [
  { label: "ETCPC Hall", src: "/images/etcpc-contest.jpg" },
  { label: "HackFest", src: "/images/hackfest-award.jpg" },
  { label: "Session", src: "/images/club-session.jpg" },
  { label: "Group", src: "/images/club-group.jpg" },
  { label: "Collage", src: "/images/club-collage.jpg" },
];

type StudioTab = "events" | "projects";
type EventFilter = "all" | "upcoming" | "past" | "hidden";

function blankEvent(): ClubEvent {
  return {
    id: newEventId(),
    title: "",
    kind: "upcoming",
    label: "WORKSHOP",
    date: "",
    dateLabel: "Schedule TBA",
    place: "",
    summary: "",
    image: null,
    visible: true,
  };
}

function blankProject(): ClubProject {
  return {
    id: newProjectId(),
    title: "",
    division: DIVISIONS[0].title,
    status: "MEMBER INITIATIVE",
    summary: "",
    stack: ["TypeScript"],
    href: "",
    linkLabel: "Visit Live Project",
    visible: true,
  };
}

function readPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        if (scale === 1 && file.size < 600_000) {
          resolve(dataUrl);
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function downloadJson(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AdminPage() {
  const [signedIn, setSignedIn] = useState(
    () => window.sessionStorage.getItem(SESSION_KEY) === "yes",
  );
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [tab, setTab] = useState<StudioTab>("events");

  // Events state
  const [eventsDraft, setEventsDraft] = useState<ClubEvent[]>(
    () => loadPublishedEvents() ?? cloneEvents(SEED_EVENTS),
  );
  const [eventsPubJson, setEventsPubJson] = useState<string>(() =>
    JSON.stringify(loadPublishedEvents() ?? SEED_EVENTS),
  );
  const [editingEvent, setEditingEvent] = useState<ClubEvent | null>(null);
  const [isNewEvent, setIsNewEvent] = useState(false);
  const [eventFilter, setEventFilter] = useState<EventFilter>("all");
  const [eventQuery, setEventQuery] = useState("");
  const [draggingPhoto, setDraggingPhoto] = useState(false);

  // Projects state
  const [projectsDraft, setProjectsDraft] = useState<ClubProject[]>(
    () => loadPublishedProjects() ?? cloneProjects(SEED_PROJECTS),
  );
  const [projectsPubJson, setProjectsPubJson] = useState<string>(() =>
    JSON.stringify(loadPublishedProjects() ?? SEED_PROJECTS),
  );
  const [editingProject, setEditingProject] = useState<ClubProject | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);
  const [stackInput, setStackInput] = useState("");
  const [projectQuery, setProjectQuery] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const importEventsRef = useRef<HTMLInputElement>(null);
  const importProjectsRef = useRef<HTMLInputElement>(null);
  const studioTabsRef = useRef<HTMLDivElement>(null);
  useTabGlider(studioTabsRef, `${signedIn}-${tab}-${eventsDraft.length}-${projectsDraft.length}`);

  const eventsDirty = useMemo(
    () => JSON.stringify(eventsDraft) !== eventsPubJson,
    [eventsDraft, eventsPubJson],
  );
  const projectsDirty = useMemo(
    () => JSON.stringify(projectsDraft) !== projectsPubJson,
    [projectsDraft, projectsPubJson],
  );

  const filteredEvents = useMemo(() => {
    const q = eventQuery.trim().toLowerCase();
    return eventsDraft.filter((event) => {
      if (eventFilter === "upcoming" && event.kind !== "upcoming") return false;
      if (eventFilter === "past" && event.kind !== "past") return false;
      if (eventFilter === "hidden" && event.visible) return false;
      if (
        q &&
        !event.title.toLowerCase().includes(q) &&
        !event.place.toLowerCase().includes(q) &&
        !event.label.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [eventsDraft, eventFilter, eventQuery]);

  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    if (!q) return projectsDraft;
    return projectsDraft.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.division.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q),
    );
  }, [projectsDraft, projectQuery]);

  const flash = (text: string) => {
    setMessage(text);
    setError("");
  };

  const signIn = (submittedCode?: string) => {
    const candidate = (submittedCode ?? code).trim().toLowerCase();
    if (candidate === DEMO_CODE) {
      window.sessionStorage.setItem(SESSION_KEY, "yes");
      setSignedIn(true);
      setCodeError("");
      setCode("");
    } else {
      setCodeError("That code did not match. Use the demo code shown above.");
    }
  };

  const signOut = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setSignedIn(false);
    setEditingEvent(null);
    setEditingProject(null);
  };

  /* ---------------- Event Actions ---------------- */
  const startAddEvent = () => {
    setEditingEvent(blankEvent());
    setIsNewEvent(true);
    setMessage("");
    setError("");
  };

  const startEditEvent = (event: ClubEvent) => {
    setEditingEvent({ ...event });
    setIsNewEvent(false);
    setMessage("");
    setError("");
  };

  const updateEventField = <K extends keyof ClubEvent>(key: K, value: ClubEvent[K]) => {
    setEditingEvent((prev) => {
      if (!prev) return prev;
      const next = { ...prev, [key]: value };
      if (key === "date") next.dateLabel = formatDateLabel(String(value));
      return next;
    });
  };

  const handlePhotoFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }
    try {
      const dataUrl = await readPhoto(file);
      updateEventField("image", dataUrl);
      flash("Photo attached. Check the live preview card before saving.");
    } catch {
      setError("That photo could not be read. Try a different image.");
    }
  };

  const onPhotoInput = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) await handlePhotoFile(file);
  };

  const onPhotoDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggingPhoto(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await handlePhotoFile(file);
  };

  const persistEvents = (list: ClubEvent[], successMsg: string) => {
    try {
      savePublishedEvents(list);
      setEventsPubJson(JSON.stringify(list));
      flash(successMsg);
      return true;
    } catch {
      setError(
        "Publish failed because browser storage is full. Try a preset campus photo or smaller upload.",
      );
      return false;
    }
  };

  const saveEvent = (publishNow: boolean) => {
    if (!editingEvent) return;
    if (!editingEvent.title.trim()) {
      setError("Give the event a title before saving.");
      return;
    }
    const saved = { ...editingEvent, title: editingEvent.title.trim() };
    const nextList = isNewEvent
      ? [saved, ...eventsDraft]
      : eventsDraft.map((item) => (item.id === saved.id ? saved : item));

    setEventsDraft(nextList);
    setEditingEvent(null);
    setIsNewEvent(false);

    if (publishNow) {
      persistEvents(nextList, "Saved & published. Open the home page Events section to see it live.");
    } else {
      flash("Saved to draft list. Press Publish when ready to go live.");
    }
  };

  const moveEvent = (id: string, direction: -1 | 1) => {
    setEventsDraft((prev) => {
      const idx = prev.findIndex((item) => item.id === id);
      const target = idx + direction;
      if (idx < 0 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const toggleEventVisible = (id: string) => {
    setEventsDraft((prev) =>
      prev.map((event) => (event.id === id ? { ...event, visible: !event.visible } : event)),
    );
  };

  const removeEvent = (event: ClubEvent) => {
    if (!window.confirm(`Delete "${event.title}" from the events list?`)) return;
    setEventsDraft((prev) => prev.filter((item) => item.id !== event.id));
    if (editingEvent?.id === event.id) setEditingEvent(null);
    flash("Removed from list. Press Publish to update the live site.");
  };

  const resetEvents = () => {
    if (!window.confirm("Reset to the original club seed events?")) return;
    clearPublishedEvents();
    const seed = cloneEvents(SEED_EVENTS);
    setEventsDraft(seed);
    setEventsPubJson(JSON.stringify(seed));
    setEditingEvent(null);
    flash("Events reset to the original seed list.");
  };

  const importEvents = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = parseEvents(JSON.parse(await file.text()));
      if (!parsed) throw new Error("invalid");
      setEventsDraft(parsed);
      setEditingEvent(null);
      flash("Events imported into draft. Press Publish to make them live.");
    } catch {
      setError("Invalid events JSON file. Choose an export created by Admin Studio.");
    }
  };

  /* ---------------- Project Actions ---------------- */
  const startAddProject = () => {
    const fresh = blankProject();
    setEditingProject(fresh);
    setStackInput(fresh.stack.join(", "));
    setIsNewProject(true);
    setMessage("");
    setError("");
  };

  const startEditProject = (project: ClubProject) => {
    setEditingProject({ ...project, stack: [...project.stack] });
    setStackInput(project.stack.join(", "));
    setIsNewProject(false);
    setMessage("");
    setError("");
  };

  const updateProjectField = <K extends keyof ClubProject>(key: K, value: ClubProject[K]) => {
    setEditingProject((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const persistProjects = (list: ClubProject[], successMsg: string) => {
    try {
      savePublishedProjects(list);
      setProjectsPubJson(JSON.stringify(list));
      flash(successMsg);
      return true;
    } catch {
      setError("Publish failed because browser storage is full.");
      return false;
    }
  };

  const saveProject = (publishNow: boolean) => {
    if (!editingProject) return;
    if (!editingProject.title.trim()) {
      setError("Give the project a title before saving.");
      return;
    }
    const parsedStack = stackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const saved: ClubProject = {
      ...editingProject,
      title: editingProject.title.trim(),
      href: editingProject.href?.trim() || undefined,
      stack: parsedStack.length ? parsedStack : ["Member Build"],
    };

    const nextList = isNewProject
      ? [saved, ...projectsDraft]
      : projectsDraft.map((item) => (item.id === saved.id ? saved : item));

    setProjectsDraft(nextList);
    setEditingProject(null);
    setIsNewProject(false);

    if (publishNow) {
      persistProjects(nextList, "Saved & published. Check Home or Work & Divisions to see it live.");
    } else {
      flash("Project saved to draft list. Press Publish when ready.");
    }
  };

  const toggleProjectVisible = (id: string) => {
    setProjectsDraft((prev) =>
      prev.map((item) => (item.id === id ? { ...item, visible: !item.visible } : item)),
    );
  };

  const removeProject = (project: ClubProject) => {
    if (!window.confirm(`Delete "${project.title}" from the projects list?`)) return;
    setProjectsDraft((prev) => prev.filter((item) => item.id !== project.id));
    if (editingProject?.id === project.id) setEditingProject(null);
    flash("Project removed from draft. Press Publish to update the live site.");
  };

  const resetProjects = () => {
    if (!window.confirm("Reset club projects to the original seed list?")) return;
    clearPublishedProjects();
    const seed = cloneProjects(SEED_PROJECTS);
    setProjectsDraft(seed);
    setProjectsPubJson(JSON.stringify(seed));
    setEditingProject(null);
    flash("Projects reset to the original seed list.");
  };

  const importProjects = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = parseProjects(JSON.parse(await file.text()));
      if (!parsed) throw new Error("invalid");
      setProjectsDraft(parsed);
      setEditingProject(null);
      flash("Projects imported into draft. Press Publish to make them live.");
    } catch {
      setError("Invalid projects JSON file. Choose an export created by Admin Studio.");
    }
  };

  if (!signedIn) {
    return (
      <main>
        <section className="page-hero">
          <div className="container admin-signin-wrap">
            <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
              ADMIN STUDIO • DEMO
            </p>
            <h1 className="page-title hero-in" style={{ animationDelay: "140ms" }}>
              Club updates, without code.
            </h1>
            <p className="page-lede hero-in" style={{ animationDelay: "260ms" }}>
              Designed for club coordinators with zero coding background: add an event or project,
              attach a photo, preview the exact live card, and publish in one click.
            </p>
            <form
              className="admin-signin hero-in"
              style={{ animationDelay: "380ms" }}
              onSubmit={(e) => {
                e.preventDefault();
                signIn();
              }}
            >
              <p className="card-label">DEMO SIGN IN</p>
              <p className="card-body">
                Demo access code for judges and reviewers:{" "}
                <strong className="demo-code">{DEMO_CODE}</strong>
              </p>
              <label className="admin-field">
                Demo code
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="off"
                  placeholder="Enter demo code"
                />
              </label>
              {codeError && (
                <p className="admin-error" role="alert">
                  {codeError}
                </p>
              )}
              <div className="admin-signin-actions">
                <button type="submit" className="btn btn-dark">
                  Sign in to Studio
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => signIn(DEMO_CODE)}
                >
                  Auto-fill &amp; enter →
                </button>
              </div>
              <p className="admin-note">
                Note: this demonstration uses client-side access only, not production security. A
                live deployment requires server-verified authentication for approved club officers.
              </p>
            </form>
          </div>
        </section>
      </main>
    );
  }

  const dirty = tab === "events" ? eventsDirty : projectsDirty;

  return (
    <main>
      <section className="page-hero admin-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
            ADMIN STUDIO • {tab === "events" ? "EVENTS" : "CLUB PROJECTS"}
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "140ms" }}>
            Manage the site in minutes.
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "240ms" }}>
            Update upcoming events, past archives, and member project cards with instant live
            previews and 1-click publishing.
          </p>

          <div ref={studioTabsRef} className="admin-studio-tabs has-glider" role="tablist" aria-label="Admin content sections">
            <span className="tab-glider-line" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={tab === "events"}
              className={tab === "events" ? "is-active" : ""}
              onClick={() => {
                setTab("events");
                setMessage("");
                setError("");
              }}
            >
              Events ({eventsDraft.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "projects"}
              className={tab === "projects" ? "is-active" : ""}
              onClick={() => {
                setTab("projects");
                setMessage("");
                setError("");
              }}
            >
              Club Projects ({projectsDraft.length})
            </button>
          </div>

          <div className="admin-toolbar">
            {tab === "events" ? (
              <>
                <button type="button" className="btn btn-dark" onClick={startAddEvent}>
                  + Add event
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={!eventsDirty}
                  onClick={() =>
                    persistEvents(
                      eventsDraft,
                      "Published. Open the home page Events section to see it live.",
                    )
                  }
                >
                  Publish
                </button>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-dark" onClick={startAddProject}>
                  + Add project
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={!projectsDirty}
                  onClick={() =>
                    persistProjects(
                      projectsDraft,
                      "Published. Check Home or Work & Divisions to see it live.",
                    )
                  }
                >
                  Publish
                </button>
              </>
            )}

            <span className={`admin-status${dirty ? " is-dirty" : ""}`} role="status">
              {dirty ? "Unpublished changes" : "Everything published"}
            </span>
            <button type="button" className="admin-link-button" onClick={signOut}>
              Sign out
            </button>
          </div>

          {message && (
            <p className="admin-message" role="status">
              {message}
            </p>
          )}
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}
        </div>
      </section>

      {tab === "events" ? (
        <section className="section admin-section">
          <div className="container admin-grid">
            <div>
              <div className="admin-filter-bar">
                <input
                  type="search"
                  className="admin-search"
                  value={eventQuery}
                  onChange={(e) => setEventQuery(e.target.value)}
                  placeholder="Search events by title, place, or category..."
                />
                <div className="filter-pills" style={{ marginBottom: 0 }}>
                  {(["all", "upcoming", "past", "hidden"] as EventFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`filter-pill${eventFilter === f ? " is-active" : ""}`}
                      onClick={() => setEventFilter(f)}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-list">
                {filteredEvents.length === 0 && (
                  <p className="card-body">No matching events found. Try clearing your filter.</p>
                )}
                {filteredEvents.map((event) => {
                  const fullIndex = eventsDraft.findIndex((item) => item.id === event.id);
                  return (
                    <article
                      className={`admin-item${event.visible ? "" : " is-hidden"}${
                        editingEvent?.id === event.id ? " is-editing" : ""
                      }`}
                      key={event.id}
                    >
                      {event.image ? (
                        <img className="admin-thumb" src={event.image} alt="" />
                      ) : (
                        <span className="admin-thumb admin-thumb-empty" aria-hidden="true">
                          <CsecLogo variant="badge" size={44} />
                        </span>
                      )}
                      <div className="admin-item-copy">
                        <h3>{event.title}</h3>
                        <p className="admin-item-meta">
                          {event.kind === "upcoming" ? "Upcoming" : "Past archive"} •{" "}
                          {event.dateLabel} • {event.place || "No place set"} •{" "}
                          {event.visible ? "Visible" : "Hidden"}
                        </p>
                        <div className="admin-item-actions">
                          <button type="button" onClick={() => startEditEvent(event)}>
                            Edit
                          </button>
                          <button type="button" onClick={() => toggleEventVisible(event.id)}>
                            {event.visible ? "Hide" : "Show"}
                          </button>
                          <button
                            type="button"
                            onClick={() => moveEvent(event.id, -1)}
                            disabled={fullIndex <= 0}
                            aria-label={`Move ${event.title} up`}
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            onClick={() => moveEvent(event.id, 1)}
                            disabled={fullIndex === eventsDraft.length - 1}
                            aria-label={`Move ${event.title} down`}
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="admin-danger"
                            onClick={() => removeEvent(event)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="admin-tools">
                <p className="card-label">BACKUP &amp; RESET</p>
                <div className="admin-tools-row">
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => {
                      downloadJson(eventsDraft, "csec-astu-events.json");
                      flash("Exported csec-astu-events.json backup.");
                    }}
                  >
                    Export events (JSON)
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => importEventsRef.current?.click()}
                  >
                    Import events (JSON)
                  </button>
                  <input
                    ref={importEventsRef}
                    type="file"
                    accept="application/json,.json"
                    hidden
                    onChange={importEvents}
                    aria-label="Import events JSON file"
                  />
                  <button type="button" className="btn btn-outline btn-small" onClick={resetEvents}>
                    Reset to original events
                  </button>
                </div>
              </div>
            </div>

            <div className="admin-editor-wrap">
              {editingEvent ? (
                <form
                  className="admin-editor"
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveEvent(true);
                  }}
                >
                  <p className="card-label">{isNewEvent ? "NEW EVENT" : "EDIT EVENT"}</p>
                  <label className="admin-field">
                    Title
                    <input
                      value={editingEvent.title}
                      onChange={(e) => updateEventField("title", e.target.value)}
                      placeholder="e.g. Intro to Systems Workshop"
                      required
                    />
                  </label>
                  <div className="admin-field-row">
                    <label className="admin-field">
                      Date
                      <input
                        type="date"
                        value={editingEvent.date}
                        onChange={(e) => updateEventField("date", e.target.value)}
                      />
                    </label>
                    <label className="admin-field">
                      Show under
                      <select
                        value={editingEvent.kind}
                        onChange={(e) => updateEventField("kind", e.target.value as EventKind)}
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="past">Past archive</option>
                      </select>
                    </label>
                  </div>
                  <div className="admin-field-row">
                    <label className="admin-field">
                      Category
                      <select
                        value={editingEvent.label}
                        onChange={(e) => updateEventField("label", e.target.value)}
                      >
                        {CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category.charAt(0) + category.slice(1).toLowerCase()}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-field">
                      Place
                      <input
                        value={editingEvent.place}
                        onChange={(e) => updateEventField("place", e.target.value)}
                        placeholder="e.g. ASTU Lab 3"
                      />
                    </label>
                  </div>
                  <label className="admin-field">
                    Summary
                    <textarea
                      value={editingEvent.summary}
                      onChange={(e) => updateEventField("summary", e.target.value)}
                      placeholder="One or two crisp sentences describing the event."
                      rows={3}
                    />
                  </label>

                  <div className="admin-field">
                    <span className="admin-field-label">Photo (drop, upload, or pick campus preset)</span>
                    <div
                      className={`admin-dropzone${draggingPhoto ? " is-dragging" : ""}`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDraggingPhoto(true);
                      }}
                      onDragLeave={() => setDraggingPhoto(false)}
                      onDrop={onPhotoDrop}
                    >
                      <div className="admin-photo-row">
                        <label className="btn btn-outline btn-small admin-photo-button">
                          {editingEvent.image ? "Change photo" : "Upload photo"}
                          <input type="file" accept="image/*" hidden onChange={onPhotoInput} />
                        </label>
                        {editingEvent.image && (
                          <button
                            type="button"
                            className="admin-link-button"
                            onClick={() => updateEventField("image", null)}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="admin-presets">
                        {PRESET_PHOTOS.map((preset) => (
                          <button
                            key={preset.src}
                            type="button"
                            className={`admin-preset-btn${
                              editingEvent.image === preset.src ? " is-active" : ""
                            }`}
                            onClick={() => updateEventField("image", preset.src)}
                          >
                            <img src={preset.src} alt="" />
                            <span>{preset.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <label className="admin-toggle">
                    <input
                      type="checkbox"
                      checked={editingEvent.visible}
                      onChange={(e) => updateEventField("visible", e.target.checked)}
                    />
                    <span>Visible on the site after publishing</span>
                  </label>

                  <div className="admin-preview">
                    <p className="card-label">LIVE PREVIEW</p>
                    <EventCard event={editingEvent} />
                  </div>

                  <div className="dialog-actions">
                    <button type="submit" className="btn btn-dark">
                      Save &amp; Publish
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => saveEvent(false)}
                    >
                      Save draft
                    </button>
                    <button
                      type="button"
                      className="admin-link-button"
                      onClick={() => setEditingEvent(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="admin-editor">
                  <p className="card-label">THREE-STEP WORKFLOW</p>
                  <ol className="admin-steps">
                    <li>Press Add event (or Edit on any existing card).</li>
                    <li>Fill the plain fields and drop a photo or pick a campus preset.</li>
                    <li>Press Save &amp; Publish to update the homepage immediately.</li>
                  </ol>
                  <button type="button" className="btn btn-dark" onClick={startAddEvent}>
                    + Add your first event
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="container">
            <p className="admin-footer-note">
              Note: changes published in this demo are stored in this browser&apos;s localStorage
              only. A production deployment requires a shared backend or CMS with server-side
              authentication.
            </p>
          </div>
        </section>
      ) : (
        <section className="section admin-section">
          <div className="container admin-grid">
            <div>
              <div className="admin-filter-bar">
                <input
                  type="search"
                  className="admin-search"
                  value={projectQuery}
                  onChange={(e) => setProjectQuery(e.target.value)}
                  placeholder="Search projects by title, division, or status..."
                />
              </div>

              <div className="admin-list">
                {filteredProjects.length === 0 && (
                  <p className="card-body">No matching projects found.</p>
                )}
                {filteredProjects.map((project) => (
                  <article
                    className={`admin-item${project.visible ? "" : " is-hidden"}${
                      editingProject?.id === project.id ? " is-editing" : ""
                    }`}
                    key={project.id}
                  >
                    <span className="admin-thumb admin-thumb-empty" aria-hidden="true">
                      <DivisionMotionIcon
                        id={DIVISIONS.find((d) => d.title === project.division)?.id ?? "development"}
                        size={26}
                      />
                    </span>
                    <div className="admin-item-copy">
                      <h3>{project.title}</h3>
                      <p className="admin-item-meta">
                        {project.division} • {project.status} •{" "}
                        {project.visible ? "Visible" : "Hidden"}
                      </p>
                      <div className="admin-item-actions">
                        <button type="button" onClick={() => startEditProject(project)}>
                          Edit
                        </button>
                        <button type="button" onClick={() => toggleProjectVisible(project.id)}>
                          {project.visible ? "Hide" : "Show"}
                        </button>
                        <button
                          type="button"
                          className="admin-danger"
                          onClick={() => removeProject(project)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="admin-tools">
                <p className="card-label">BACKUP &amp; RESET</p>
                <div className="admin-tools-row">
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => {
                      downloadJson(projectsDraft, "csec-astu-projects.json");
                      flash("Exported csec-astu-projects.json backup.");
                    }}
                  >
                    Export projects (JSON)
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => importProjectsRef.current?.click()}
                  >
                    Import projects (JSON)
                  </button>
                  <input
                    ref={importProjectsRef}
                    type="file"
                    accept="application/json,.json"
                    hidden
                    onChange={importProjects}
                    aria-label="Import projects JSON file"
                  />
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={resetProjects}
                  >
                    Reset projects
                  </button>
                </div>
              </div>
            </div>

            <div className="admin-editor-wrap">
              {editingProject ? (
                <form
                  className="admin-editor"
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveProject(true);
                  }}
                >
                  <p className="card-label">{isNewProject ? "NEW PROJECT" : "EDIT PROJECT"}</p>
                  <label className="admin-field">
                    Title
                    <input
                      value={editingProject.title}
                      onChange={(e) => updateProjectField("title", e.target.value)}
                      placeholder="e.g. CampusFix"
                      required
                    />
                  </label>
                  <div className="admin-field-row">
                    <label className="admin-field">
                      Division
                      <select
                        value={editingProject.division}
                        onChange={(e) => updateProjectField("division", e.target.value)}
                      >
                        {DIVISIONS.map((d) => (
                          <option key={d.id} value={d.title}>
                            {d.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-field">
                      Status label
                      <input
                        value={editingProject.status}
                        onChange={(e) => updateProjectField("status", e.target.value)}
                        placeholder="e.g. LIVE PLATFORM"
                      />
                    </label>
                  </div>
                  <label className="admin-field">
                    Summary
                    <textarea
                      value={editingProject.summary}
                      onChange={(e) => updateProjectField("summary", e.target.value)}
                      placeholder="Concise description of the problem solved and who uses it."
                      rows={3}
                    />
                  </label>
                  <div className="admin-field-row">
                    <label className="admin-field">
                      Tags / Stack (comma-separated)
                      <input
                        value={stackInput}
                        onChange={(e) => setStackInput(e.target.value)}
                        placeholder="TypeScript, React, Postgres"
                      />
                    </label>
                    <label className="admin-field">
                      Live URL (optional)
                      <input
                        type="url"
                        value={editingProject.href || ""}
                        onChange={(e) => updateProjectField("href", e.target.value)}
                        placeholder="https://..."
                      />
                    </label>
                  </div>
                  <label className="admin-toggle">
                    <input
                      type="checkbox"
                      checked={editingProject.visible}
                      onChange={(e) => updateProjectField("visible", e.target.checked)}
                    />
                    <span>Visible on Home and Work &amp; Divisions</span>
                  </label>

                  <div className="admin-preview">
                    <p className="card-label">LIVE PREVIEW</p>
                    <ProjectCard
                      project={{
                        ...editingProject,
                        stack: stackInput
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }}
                    />
                  </div>

                  <div className="dialog-actions">
                    <button type="submit" className="btn btn-dark">
                      Save &amp; Publish
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => saveProject(false)}
                    >
                      Save draft
                    </button>
                    <button
                      type="button"
                      className="admin-link-button"
                      onClick={() => setEditingProject(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="admin-editor">
                  <p className="card-label">PROJECT DIRECTORY MANAGEMENT</p>
                  <ol className="admin-steps">
                    <li>Select any project on the left to update its summary, stack, or links.</li>
                    <li>Assign its technical division and optional live URL.</li>
                    <li>Press Save &amp; Publish to update Home and Work &amp; Divisions immediately.</li>
                  </ol>
                  <button type="button" className="btn btn-dark" onClick={startAddProject}>
                    + Add club project
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="container">
            <p className="admin-footer-note">
              Note: published projects are stored in this browser only until connected to a shared
              backend.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
