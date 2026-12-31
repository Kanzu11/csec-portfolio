import { useState } from "react";
import SectionHead from "./SectionHead";

const DIVISIONS = [
  {
    name: "Software Development",
    responsibilities:
      "Architects and maintains campus web applications, design systems, and open-source club repositories.",
    activities: "Code review clinics, UI/UX workshops, and team-based semester build sprints.",
    contribution: "Delivered colleges.astu.edu.et and student-facing campus tooling.",
  },
  {
    name: "Competitive Programming",
    responsibilities:
      "Trains ASTU contest teams in algorithms, data structures, and problem-solving under time pressure.",
    activities: "Weekly algorithm clinics, mock ICPC qualifiers, and national contest preparation.",
    contribution: "ETCPC hosting and ICPC finalist teams trained at ASTU.",
  },
  {
    name: "Cybersecurity & AI",
    responsibilities:
      "Explores secure systems, applied machine learning, and responsible use of AI in student projects.",
    activities: "Capture-the-flag practice, security reviews, and applied AI study sessions.",
    contribution: "Security-aware builders across every club project and contest team.",
  },
];

export default function Work() {
  const [active, setActive] = useState(0);
  const division = DIVISIONS[active];

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          eyebrow="OUR WORK"
          title="Our Work & Divisions"
          note="Real software engineered by CSEC ASTU members, supported by specialized technical divisions."
        />

        <article className="featured-card" data-reveal>
          <span className="photo-frame featured-photo">
            <img
              src="/images/club-session.jpg"
              alt="CSEC ASTU members gathered for a club session on campus"
              width={1280}
              height={960}
              style={{ objectPosition: "58% 42%" }}
              loading="lazy"
              decoding="async"
            />
          </span>
          <div className="featured-copy">
            <p className="badge-row">
              <span className="badge">FEATURED PROJECT</span>
              <span className="badge-mono">LIVE UNIVERSITY PLATFORM</span>
            </p>
            <h3>colleges.astu.edu.et</h3>
            <p className="card-body">
              Problem &amp; Solution: Academic departments needed a unified digital directory;
              CSEC ASTU engineered a fast, accessible web portal serving university colleges and
              students.
            </p>
            <p className="mono-line">STACK: TypeScript • React &amp; Next.js • University Infrastructure</p>
            <p className="mono-line">CONTRIBUTORS: CSEC ASTU Development Division</p>
            <p className="featured-links">
              <a href="https://colleges.astu.edu.et" target="_blank" rel="noreferrer">
                Visit Live Project <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <span className="repo-placeholder">
                Repository (Placeholder) <span aria-hidden="true">&lt;/&gt;</span>
              </span>
            </p>
          </div>
        </article>

        <div className="project-grid">
          <article className="project-card" data-reveal data-reveal-delay={0}>
            <p className="card-label">COMPETITIVE TOOLS (PLACEHOLDER)</p>
            <h3>Contest Training &amp; Judge Tracker</h3>
            <p className="card-body">
              [Placeholder] Internal problem-set tracker supporting weekly algorithmic clinics
              and mock ICPC qualifiers.
            </p>
            <p className="project-foot">
              <span>Python • PostgreSQL • Docker</span>
              <span>Repository &lt;/&gt;</span>
            </p>
          </article>
          <article className="project-card" data-reveal data-reveal-delay={90}>
            <p className="card-label">OPEN SOURCE (PLACEHOLDER)</p>
            <h3>ASTU Student Resource Archive</h3>
            <p className="card-body">
              [Placeholder] Curated open-source engineering guides, lab templates, and onboarding
              materials for new cohorts.
            </p>
            <p className="project-foot">
              <span>TypeScript • Vite • Markdown</span>
              <span>Repository &lt;/&gt;</span>
            </p>
          </article>
        </div>

        <div className="division-explorer" data-reveal>
          <p className="card-label">DIVISION EXPLORER</p>
          <div className="division-tabs" role="tablist" aria-label="Divisions">
            {DIVISIONS.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? "is-active" : ""}
                onClick={() => setActive(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="division-panel" key={division.name} role="tabpanel">
            <div>
              <p className="card-label">RESPONSIBILITIES</p>
              <p className="card-body">{division.responsibilities}</p>
            </div>
            <div>
              <p className="card-label">ACTIVITIES</p>
              <p className="card-body">{division.activities}</p>
            </div>
            <div>
              <p className="card-label">KEY CONTRIBUTION</p>
              <p className="card-body">{division.contribution}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
