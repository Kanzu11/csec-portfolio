import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead";
import EventCard from "./EventCard";
import {
  EVENTS_STORAGE_KEY,
  getPublicEvents,
  type ClubEvent,
  type EventKind,
} from "../data/events";
import { useTabGlider } from "../hooks/useTabGlider";

export default function Events() {
  const [tab, setTab] = useState<EventKind>("upcoming");
  const [all, setAll] = useState<ClubEvent[]>(() => getPublicEvents());
  const tabsRef = useRef<HTMLDivElement>(null);
  useTabGlider(tabsRef, `${tab}-${all.length}`);

  useEffect(() => {
    const refresh = () => setAll(getPublicEvents());
    const onStorage = (e: StorageEvent) => {
      if (e.key === EVENTS_STORAGE_KEY) refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const upcomingCount = all.filter((e) => e.kind === "upcoming").length;
  const pastCount = all.filter((e) => e.kind === "past").length;
  const events = all.filter((event) => event.kind === tab);

  return (
    <section className="section" id="events">
      <div className="container">
        <SectionHead
          eyebrow="OUR EVENTS"
          title="Workshops, Contests & Gatherings"
          note="Technical clinics, national programming contests, and open engineering workshops hosted on campus in Adama."
        />
        <div className="events-grid">
          <figure className="photo-figure" data-reveal="curtain">
            <span className="photo-frame">
              <img
                src="/images/club-group.jpg"
                alt="CSEC ASTU members gathered together on campus"
                width={867}
                height={648}
                style={{ objectPosition: "50% 38%" }}
                loading="lazy"
                decoding="async"
              />
            </span>
            <figcaption>CSEC ASTU members gathered on campus in Adama</figcaption>
          </figure>

          <div data-reveal>
            <div className="event-tabs-row">
              <div ref={tabsRef} className="event-tabs has-glider" role="tablist" aria-label="Events">
                <span className="tab-glider-pill" aria-hidden="true" />
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "upcoming"}
                  className={tab === "upcoming" ? "is-active" : ""}
                  onClick={() => setTab("upcoming")}
                >
                  Upcoming ({upcomingCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "past"}
                  className={tab === "past" ? "is-active" : ""}
                  onClick={() => setTab("past")}
                >
                  Past Archive ({pastCount})
                </button>
              </div>
            </div>
            <div className="event-list" key={tab} role="tabpanel">
              {events.length === 0 && (
                <p className="card-body">
                  {tab === "upcoming"
                    ? "No upcoming events are published right now. Check back soon."
                    : "No past events are published right now."}
                </p>
              )}
              {events.map((event) => (
                <EventCard event={event} key={event.id} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
