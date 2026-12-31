import type { ClubEvent } from "../data/events";

/**
 * The one event card used on the homepage, the events listing, and the
 * admin preview, so what an admin previews is what visitors see.
 */
export default function EventCard({ event }: { event: ClubEvent }) {
  const label = event.date
    ? `${event.label} • ${event.dateLabel.toUpperCase()}`
    : `${event.label} (${event.dateLabel.toUpperCase()})`;
  return (
    <article className="event-card">
      {event.image && (
        <span className="photo-frame event-card-photo">
          <img src={event.image} alt="" loading="lazy" decoding="async" />
        </span>
      )}
      <div className="event-card-copy">
        <p className="card-label">{label}</p>
        <h3>{event.title || "Untitled event"}</h3>
        <p className="card-body">{event.summary}</p>
      </div>
      <p className="event-place">{event.place.toUpperCase()}</p>
    </article>
  );
}
