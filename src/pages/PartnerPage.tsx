import { useState } from "react";
import SectionHead from "../components/SectionHead";
import PartnerDialog from "../components/PartnerDialog";
import { PARTNER_HEADING, PARTNER_OPTIONS, PARTNER_SUMMARY, VISIT } from "../data/content";

const STEPS = [
  {
    title: "Start one conversation",
    body: "Send the short inquiry below, or copy it into your own email. Tell us which option fits and what your team needs.",
  },
  {
    title: "Meet the club",
    body: "Visit us in Adama or meet online. See a division session, meet the leads, and agree on scope, dates, and what success looks like.",
  },
  {
    title: "Build in the open",
    body: "Members do the work with mentors reviewing. You get progress you can see, and a result you can share with your team.",
  },
];

/**
 * Partner page: the five partnership options from the club content
 * seed, what partners get, how to start, and visit details.
 */
export default function PartnerPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "60ms" }}>
            PARTNER WITH US
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "160ms" }}>
            {PARTNER_HEADING}
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "280ms" }}>
            {PARTNER_SUMMARY}
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "400ms" }}>
            <button type="button" className="btn btn-dark" onClick={() => setDialogOpen(true)}>
              Start a Partnership Inquiry <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <a className="btn btn-outline" href="#/work">
              See Our Work First
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="FIVE WAYS IN"
            title="Choose How to Partner"
            note="Every option starts the same way: one conversation. Pick the door that fits your team."
          />
          <div className="partner-option-list">
            {PARTNER_OPTIONS.map((option, i) => (
              <article className="partner-option" key={option.title} data-reveal>
                <p className="partner-option-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3>{option.title}</h3>
                  <p className="card-body">{option.body}</p>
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
              <article className="proof-item" key={step.title} data-reveal data-reveal-delay={i * 80}>
                <p className="card-label">STEP {i + 1}</p>
                <h3>{step.title}</h3>
                <p className="card-body">{step.body}</p>
              </article>
            ))}
          </div>
          <div className="page-cta" data-reveal>
            <div>
              <h3>Ready when you are.</h3>
              <p className="card-body">
                The inquiry takes under a minute. Copy it, or send it as an email, and the club
                will reply with next steps.
              </p>
            </div>
            <button type="button" className="btn btn-dark" onClick={() => setDialogOpen(true)}>
              Start a Partnership Inquiry <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="visit-grid">
            <figure className="photo-figure" data-reveal>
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
              <figcaption>CSEC ASTU members gathered on campus</figcaption>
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
                CONTACT (PLACEHOLDER):{" "}
                <a className="visit-mail" href="mailto:partnerships@csec-astu.org">
                  partnerships@csec-astu.org
                </a>
              </p>
              <div className="hero-actions visit-actions">
                <a className="btn btn-dark" href={VISIT.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
                <button type="button" className="btn btn-outline" onClick={() => setDialogOpen(true)}>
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
      />
    </main>
  );
}
