import { useEffect, useMemo, useRef, useState } from "react";

interface IndexItem {
  id: string;
  group: string;
  title: string;
  meta: string;
  action: () => void;
}

export default function QuickIndex({
  open,
  onClose,
  onNavigate,
  onOpenInquiry,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (hash: string) => void;
  onOpenInquiry: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: IndexItem[] = useMemo(
    () => [
      { id: "ch-top", group: "Chapters", title: "Overview & Hero", meta: "01 // HOME", action: () => onNavigate("#/") },
      { id: "ch-impact", group: "Chapters", title: "Twelve Years in Numbers", meta: "02 // IMPACT", action: () => onNavigate("#impact") },
      { id: "ch-legacy", group: "Chapters", title: "Legacy Timeline (2014–2026)", meta: "03 // LEGACY", action: () => onNavigate("#legacy") },
      { id: "ch-people", group: "Chapters", title: "Leadership, Alumni & Crew", meta: "04 // PEOPLE", action: () => onNavigate("#people") },
      { id: "ch-achievements", group: "Chapters", title: "Verified Milestones", meta: "05 // PROOF", action: () => onNavigate("#achievements") },
      { id: "ch-work", group: "Chapters", title: "Projects & Division Explorer", meta: "06 // WORK", action: () => onNavigate("#work") },
      { id: "ch-events", group: "Chapters", title: "Workshops, Contests & Archive", meta: "07 // EVENTS", action: () => onNavigate("#events") },

      { id: "pg-work", group: "Pages", title: "Work & Divisions Directory", meta: "#/work", action: () => onNavigate("#/work") },
      { id: "pg-partner", group: "Pages", title: "Partner With Us", meta: "#/partner", action: () => onNavigate("#/partner") },
      { id: "pg-admin", group: "Pages", title: "Zero-Code Admin Studio", meta: "#/admin", action: () => onNavigate("#/admin") },

      { id: "div-dev", group: "Divisions", title: "Development", meta: "WEB & INFRA", action: () => onNavigate("#/work") },
      { id: "div-cp", group: "Divisions", title: "Competitive Programming", meta: "ETCPC // ICPC", action: () => onNavigate("#/work") },
      { id: "div-cyber", group: "Divisions", title: "Cybersecurity", meta: "CTF & DEFENSE", action: () => onNavigate("#/work") },
      { id: "div-ai", group: "Divisions", title: "AI and Data", meta: "ML & RESEARCH", action: () => onNavigate("#/work") },
      { id: "div-design", group: "Divisions", title: "Design and Media", meta: "UI & STORY", action: () => onNavigate("#/work") },

      { id: "act-inquiry", group: "Actions", title: "Start a Partnership Inquiry", meta: "OPEN DIALOG", action: onOpenInquiry },
    ],
    [onNavigate, onOpenInquiry],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelected(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        const item = filtered[selected];
        onClose();
        item.action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, selected, onClose]);

  if (!open) return null;

  const grouped = new Map<string, { item: IndexItem; flatIndex: number }[]>();
  filtered.forEach((item, flatIndex) => {
    const list = grouped.get(item.group) ?? [];
    list.push({ item, flatIndex });
    grouped.set(item.group, list);
  });

  return (
    <div className="quick-backdrop" onClick={onClose}>
      <div
        className="quick-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Editorial quick index"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="quick-search-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Jump to a chapter, division, page, or action..."
          />
          <span className="quick-esc">ESC</span>
        </div>

        <div className="quick-list" role="listbox">
          {filtered.length === 0 && (
            <p className="quick-empty">No matches for &ldquo;{query}&rdquo;.</p>
          )}
          {Array.from(grouped.entries()).map(([group, entries]) => (
            <div key={group}>
              <p className="quick-group-label">{group}</p>
              {entries.map(({ item, flatIndex }) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={flatIndex === selected}
                  className={`quick-item${flatIndex === selected ? " is-selected" : ""}`}
                  onMouseEnter={() => setSelected(flatIndex)}
                  onClick={() => {
                    onClose();
                    item.action();
                  }}
                >
                  <span className="quick-item-title">{item.title}</span>
                  <span className="quick-item-meta">{item.meta}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="quick-foot">
          <span>↑↓ Navigate • ↵ Jump</span>
          <span>CSEC ASTU // INDEX</span>
        </div>
      </div>
    </div>
  );
}
