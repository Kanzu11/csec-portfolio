import { useMemo, useRef, useState, type ChangeEvent } from "react";
import EventCard from "../components/EventCard";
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

/**
 * Admin demo for non-coders. This is a front-end demo only: the demo
 * code is shown on the sign-in screen so judges can enter, and
 * published events save in this browser (localStorage), not on a
 * shared server. A real deployment needs secure sign-in for approved
 * people only, plus a shared backend. See README.md.
 */
const DEMO_CODE = "csec-demo";
const SESSION_KEY = "csec-astu-admin-demo-signed-in";
const CATEGORIES = ["WORKSHOP", "HACKATHON", "CONTEST", "TALK", "GATHERING", "EVENT"];

function blankEvent(): ClubEvent {
  return {
    id: newEventId(),
    title: "",
    kind: "upcoming",
    label: "WORKSHOP",
    date: "",
    dateLabel: "Placeholder date",
    place: "",
    summary: "",
    image: null,
    visible: true,
  };
}

/** Read a photo file, shrink it in the browser, and return a data URL. */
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

export default function AdminPage() {
  const [signedIn, setSignedIn] = useState(
    () => window.sessionStorage.getItem(SESSION_KEY) === "yes",
  );
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const [draft, setDraft] = useState<ClubEvent[]>(
    () => loadPublishedEvents() ?? cloneEvents(SEED_EVENTS),
  );
  const [publishedJson, setPublishedJson] = useState<string>(() =>
    JSON.stringify(loadPublishedEvents() ?? SEED_EVENTS),
  );
  const [editing, setEditing] = useState<ClubEvent | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const importRef = useRef<HTMLInputElement>(null);

  const dirty = useMemo(() => JSON.stringify(draft) !== publishedJson, [draft, publishedJson]);

  const signIn = () => {
    if (code.trim().toLowerCase() === DEMO_CODE) {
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
    setEditing(null);
  };

  const flash = (text: string) => {
    setMessage(text);
    setError("");
  };

  const startAdd = () => {
    setEditing(blankEvent());
    setIsNew(true);
    setMessage("");
    setError("");
  };

  const startEdit = (event: ClubEvent) => {
    setEditing({ ...event });
    setIsNew(false);
    setMessage("");
    setError("");
  };

  const updateField = <K extends keyof ClubEvent>(key: K, value: ClubEvent[K]) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const next = { ...prev, [key]: value };
      if (key === "date") next.dateLabel = formatDateLabel(String(value));
      return next;
    });
  };

  const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file for the photo.");
      return;
    }
    try {
      const dataUrl = await readPhoto(file);
      updateField("image", dataUrl);
      flash("Photo added. Check the preview, then save to the list.");
    } catch {
      setError("That photo could not be read. Try a different image.");
    }
  };

  const saveToList = () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      setError("Give the event a title before saving.");
      return;
    }
    const saved = { ...editing, title: editing.title.trim() };
    setDraft((prev) =>
      isNew ? [...prev, saved] : prev.map((event) => (event.id === saved.id ? saved : event)),
    );
    setEditing(null);
    setIsNew(false);
    flash("Saved to the list. Press Publish to make it live on the site.");
  };

  const move = (index: number, direction: -1 | 1) => {
    setDraft((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const toggleVisible = (id: string) => {
    setDraft((prev) =>
      prev.map((event) => (event.id === id ? { ...event, visible: !event.visible } : event)),
    );
  };

  const remove = (event: ClubEvent) => {
    if (!window.confirm(`Delete "${event.title}" from the list? This cannot be undone.`)) return;
    setDraft((prev) => prev.filter((item) => item.id !== event.id));
    if (editing?.id === event.id) setEditing(null);
    flash("Deleted from the list. Press Publish to make the change live.");
  };

  const publish = () => {
    try {
      savePublishedEvents(draft);
      setPublishedJson(JSON.stringify(draft));
      flash("Published. Open the home page and scroll to Events to see it live.");
    } catch {
      setError(
        "Publish failed because this browser storage is full. Try a smaller photo, or remove an old event photo, then publish again.",
      );
    }
  };

  const resetToSeed = () => {
    if (
      !window.confirm(
        "Reset to the original placeholder events? Your published events in this browser will be replaced.",
      )
    ) {
      return;
    }
    clearPublishedEvents();
    const seed = cloneEvents(SEED_EVENTS);
    setDraft(seed);
    setPublishedJson(JSON.stringify(seed));
    setEditing(null);
    flash("Reset done. The site is showing the original placeholder events again.");
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "csec-astu-events.json";
    link.click();
    URL.revokeObjectURL(url);
    flash("Exported. Keep the file as a backup of this events list.");
  };

  const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = parseEvents(JSON.parse(await file.text()));
      if (!parsed) throw new Error("invalid");
      setDraft(parsed);
      setEditing(null);
      flash("Imported into the list. Check it, then press Publish to make it live.");
    } catch {
      setError("That file is not a valid events export. Choose a file exported from this admin.");
    }
  };

  if (!signedIn) {
    return (
      <main>
        <section className="page-hero">
          <div className="container admin-signin-wrap">
            <p className="eyebrow hero-in" style={{ animationDelay: "60ms" }}>
              ADMIN DEMO
            </p>
            <h1 className="page-title hero-in" style={{ animationDelay: "160ms" }}>
              Club admin, made simple.
            </h1>
            <p className="page-lede hero-in" style={{ animationDelay: "280ms" }}>
              This demo shows how a club member with no coding experience can add an event with a
              photo, preview it, and publish it to the site.
            </p>
            <form
              className="admin-signin hero-in"
              style={{ animationDelay: "400ms" }}
              onSubmit={(e) => {
                e.preventDefault();
                signIn();
              }}
            >
              <p className="card-label">DEMO SIGN IN</p>
              <p className="card-body">
                For the demo, the code is shown here so anyone reviewing can enter:{" "}
                <strong className="demo-code">{DEMO_CODE}</strong>
              </p>
              <label className="admin-field">
                Demo code
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="off"
                  placeholder="Type the demo code"
                />
              </label>
              {codeError && (
                <p className="admin-error" role="alert">
                  {codeError}
                </p>
              )}
              <button type="submit" className="btn btn-dark">
                Sign in to the demo
              </button>
              <p className="admin-note">
                Honest limit: this is a demo sign-in, not real security. A live site must use
                secure sign-in for approved people only.
              </p>
            </form>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="page-hero admin-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "60ms" }}>
            ADMIN DEMO • EVENTS
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "160ms" }}>
            Events, without code.
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "280ms" }}>
            Three steps: edit an event, save it to the list, then publish. The preview shows
            exactly how the card will look on the site.
          </p>
          <div className="admin-toolbar hero-in" style={{ animationDelay: "400ms" }}>
            <button type="button" className="btn btn-dark" onClick={startAdd}>
              + Add event
            </button>
            <button type="button" className="btn btn-outline" onClick={publish}>
              Publish
            </button>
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

      <section className="section admin-section">
        <div className="container admin-grid">
          <div>
            <p className="card-label">YOUR EVENTS ({draft.length})</p>
            <div className="admin-list">
              {draft.length === 0 && (
                <p className="card-body">
                  No events in the list. Press Add event to create the first one.
                </p>
              )}
              {draft.map((event, index) => (
                <article
                  className={`admin-item${event.visible ? "" : " is-hidden"}${
                    editing?.id === event.id ? " is-editing" : ""
                  }`}
                  key={event.id}
                >
                  {event.image ? (
                    <img className="admin-thumb" src={event.image} alt="" />
                  ) : (
                    <span className="admin-thumb admin-thumb-empty" aria-hidden="true">
                      CSEC
                    </span>
                  )}
                  <div className="admin-item-copy">
                    <h3>{event.title}</h3>
                    <p className="admin-item-meta">
                      {event.kind === "upcoming" ? "Upcoming" : "Past archive"} •{" "}
                      {event.dateLabel} • {event.place || "No place set"} •{" "}
                      {event.visible ? "Visible on site" : "Hidden"}
                    </p>
                    <div className="admin-item-actions">
                      <button type="button" onClick={() => startEdit(event)}>
                        Edit
                      </button>
                      <button type="button" onClick={() => toggleVisible(event.id)}>
                        {event.visible ? "Hide" : "Show"}
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, -1)}
                        disabled={index === 0}
                        aria-label={`Move ${event.title} up`}
                      >
                        ↑ Up
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, 1)}
                        disabled={index === draft.length - 1}
                        aria-label={`Move ${event.title} down`}
                      >
                        ↓ Down
                      </button>
                      <button
                        type="button"
                        className="admin-danger"
                        onClick={() => remove(event)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="admin-tools">
              <p className="card-label">BACKUP AND RESET</p>
              <div className="admin-tools-row">
                <button type="button" className="btn btn-outline btn-small" onClick={exportJson}>
                  Export events (JSON)
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => importRef.current?.click()}
                >
                  Import events (JSON)
                </button>
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json,.json"
                  hidden
                  onChange={importJson}
                  aria-label="Import events JSON file"
                />
                <button type="button" className="btn btn-outline btn-small" onClick={resetToSeed}>
                  Reset to original events
                </button>
              </div>
              <p className="admin-note">
                Export before big changes. Import replaces the list above, and Publish makes it
                live.
              </p>
            </div>
          </div>

          <div className="admin-editor-wrap">
            {editing ? (
              <form
                className="admin-editor"
                onSubmit={(e) => {
                  e.preventDefault();
                  saveToList();
                }}
              >
                <p className="card-label">{isNew ? "NEW EVENT" : "EDIT EVENT"}</p>
                <label className="admin-field">
                  Title
                  <input
                    value={editing.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="For example: Intro to Git Workshop"
                    required
                  />
                </label>
                <div className="admin-field-row">
                  <label className="admin-field">
                    Date
                    <input
                      type="date"
                      value={editing.date}
                      onChange={(e) => updateField("date", e.target.value)}
                    />
                  </label>
                  <label className="admin-field">
                    Show under
                    <select
                      value={editing.kind}
                      onChange={(e) => updateField("kind", e.target.value as EventKind)}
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
                      value={editing.label}
                      onChange={(e) => updateField("label", e.target.value)}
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
                      value={editing.place}
                      onChange={(e) => updateField("place", e.target.value)}
                      placeholder="For example: ASTU Lab"
                    />
                  </label>
                </div>
                <label className="admin-field">
                  Summary
                  <textarea
                    value={editing.summary}
                    onChange={(e) => updateField("summary", e.target.value)}
                    placeholder="One or two plain sentences about the event."
                    rows={3}
                  />
                </label>
                <div className="admin-field">
                  <span className="admin-field-label">Photo</span>
                  <div className="admin-photo-row">
                    <label className="btn btn-outline btn-small admin-photo-button">
                      {editing.image ? "Change photo" : "Upload photo"}
                      <input type="file" accept="image/*" hidden onChange={onPhoto} />
                    </label>
                    {editing.image && (
                      <button
                        type="button"
                        className="admin-link-button"
                        onClick={() => updateField("image", null)}
                      >
                        Remove photo
                      </button>
                    )}
                  </div>
                  <p className="admin-note">
                    Photos are shrunk in your browser before saving, so large phone photos are
                    fine.
                  </p>
                </div>
                <label className="admin-toggle">
                  <input
                    type="checkbox"
                    checked={editing.visible}
                    onChange={(e) => updateField("visible", e.target.checked)}
                  />
                  <span>Visible on the site after publishing</span>
                </label>

                <div className="admin-preview">
                  <p className="card-label">PREVIEW: HOW VISITORS WILL SEE IT</p>
                  <EventCard event={editing} />
                </div>

                <div className="dialog-actions">
                  <button type="submit" className="btn btn-dark">
                    Save to list
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setEditing(null)}
                  >
                    Cancel
                  </button>
                </div>
                <p className="admin-note">
                  Saving updates the list on the left. Nothing goes live until you press Publish.
                </p>
              </form>
            ) : (
              <div className="admin-editor admin-editor-empty">
                <p className="card-label">HOW IT WORKS</p>
                <ol className="admin-steps">
                  <li>Press Add event, or Edit on an event in the list.</li>
                  <li>Fill the form and add a photo. Watch the preview.</li>
                  <li>Press Save to list.</li>
                  <li>Press Publish, then open the home page Events section to see it live.</li>
                </ol>
                <button type="button" className="btn btn-dark" onClick={startAdd}>
                  + Add your first event
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="container">
          <p className="admin-footer-note">
            Demo limit, stated plainly: this admin saves in this browser only. Other visitors do
            not see your published events until the club connects a shared backend with secure
            sign-in for approved people only.
          </p>
        </div>
      </section>
    </main>
  );
}
