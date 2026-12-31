import { useState } from "react";
import SectionHead from "../components/SectionHead";
import PartnerDialog from "../components/PartnerDialog";
import { PARTNER_HEADING, PARTNER_OPTIONS, PARTNER_SUMMARY, VISIT } from "../data/content";
import { PartnerMotionIcon } from "../components/MotionIcons";

const FACTS = [
  { value: "140+", label: "Active Vetted Members" },
  { value: "5", label: "Technical Divisions" },
  { value: "12 YRS", label: "Unbroken Continuity" },
  { value: "ADAMA", label: "Direct ASTU Campus" },
];

const STEPS = [
  {
    title: "Start one conversation",
    body: "Pick the partnership track below and send the short pre-filled inquiry—takes under a minute.",
  },
  {
    title: "Meet the club",
    body: "Visit us in Adama or meet online. Sit in on a division clinic, meet the leads, and align on scope and timeline.",
  },
  {
    title: "Build in the open",
    body: "Members deliver with mentors reviewing milestones. You see real engineering progress, not slideware.",
  },
];

export default function PartnerPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string>(PARTNER_OPTIONS[0].title);

  const openTrack = (trackTitle: string) => {
    setSelectedTrack(trackTitle);
    setDialogOpen(true);
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
            PARTNER WITH US • INDUSTRY &amp; ACADEMIA
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "140ms" }}>
            {PARTNER_HEADING}
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "260ms" }}>
            {PARTNER_SUMMARY}
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "380ms" }}>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => openTrack(PARTNER_OPTIONS[0].title)}
            >
              Start a Partnership Inquiry <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <a className="btn btn-outline" href="#/work">
              See Our Work First
            </a>
          </div>

          <div className="partner-facts hero-in" style={{ animationDelay: "480ms" }}>
            {FACTS.map((fact) => (
              <div className="partner-fact" key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="FIVE WAYS IN"
            title="Choose How to Partner"
            note="Select any track to open a pre-filled inquiry tailored to your team's goal."
          />
          <div className="partner-option-list">
            {PARTNER_OPTIONS.map((option, i) => (
              <article className="partner-option" key={option.title} data-reveal="slide" data-reveal-delay={i * 55}>
                <div className="partner-option-lead">
                  <p className="partner-option-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <span className="motion-icon-badge motion-icon-badge-sm">
                    <PartnerMotionIcon index={i} size={18} />
                  </span>
                </div>
                <div>
                  <p className="card-label" style={{ marginBottom: "8px" }}>
                    {option.track}
                  </p>
                  <h3>{option.title}</h3>
                  <p className="card-body">{option.body}</p>
                  <button
                    type="button"
                    className="partner-track-btn"
                    onClick={() => openTrack(option.title)}
                  >
                    Inquire about this track →
                  </button>
                </div>
                <div className="partner-option-get">
                  <p className="card-label">WHAT YOU GET</p>
                  <p className="card-body">{option.get}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="HOW TO START" title="Three Steps, No Maze" />
          <div className="proof-grid proof-grid-page">
            {STEPS.map((step, i) => (
              <article className="proof-item" key={step.title} data-reveal data-reveal-delay={i * 75}>
                <p className="card-label">STEP 0{i + 1}</p>
                <h3>{step.title}</h3>
                <p className="card-body">{step.body}</p>
              </article>
            ))}
          </div>
          <div className="page-cta" data-reveal>
            <div>
              <h3>Ready when you are.</h3>
              <p className="card-body">
                The inquiry takes under a minute. Copy it directly or open it in your email
                client—we reply with next steps.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => openTrack(PARTNER_OPTIONS[3].title)}
            >
              Start a Partnership Inquiry <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="visit-grid">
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
              <p className="eyebrow eyebrow-rule">
                <span className="eyebrow-text">VISIT US</span>
                <span className="eyebrow-line" aria-hidden="true" />
              </p>
              <h2>{VISIT.heading}</h2>
              <p className="card-body visit-place">{VISIT.place}</p>
              <p className="mono-line">PLUS CODE: {VISIT.plusCode}</p>
              <p className="mono-line">
                EMAIL:{" "}
                <a className="visit-mail" href="mailto:partnerships@csec-astu.org">
                  partnerships@csec-astu.org
                </a>
              </p>
              <div className="hero-actions visit-actions">
                <a className="btn btn-dark" href={VISIT.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => openTrack(PARTNER_OPTIONS[0].title)}
                >
                  Send an Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnerDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        interests={PARTNER_OPTIONS.map((option) => option.title)}
        initialInterest={selectedTrack}
      />
    </main>
  );
}
