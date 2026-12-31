import { useEffect, useState } from "react";
import SectionHead from "./SectionHead";
import DivisionAccordion from "./DivisionAccordion";
import {
  PROJECTS_STORAGE_KEY,
  getPublicProjects,
  type ClubProject,
} from "../data/projects";
import { LiveBeacon } from "./MotionIcons";

export default function Work() {
  const [projects, setProjects] = useState<ClubProject[]>(() => getPublicProjects());

  useEffect(() => {
    const refresh = () => setProjects(getPublicProjects());
    const onStorage = (e: StorageEvent) => {
      if (e.key === PROJECTS_STORAGE_KEY) refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured?.id).slice(0, 2);

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          eyebrow="OUR WORK"
          title="Our Work & Divisions"
          note="Real software engineered by CSEC ASTU members across five specialized technical divisions."
        />

        {featured && (
          <article className="featured-card" data-reveal>
            <span className="photo-frame featured-photo">
              <img
                src={featured.image || "/images/club-session.jpg"}
                alt={`${featured.title} built by CSEC ASTU`}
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
                <span className="badge-mono badge-live">
                  <LiveBeacon label="Live" />
                  <span>{featured.status}</span>
                </span>
              </p>
              <h3>{featured.title}</h3>
              <p className="card-body">{featured.summary}</p>
              <div className="project-stack-row">
                {featured.stack.map((tag) => (
                  <span className="stack-pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mono-line">
                DIVISION: {featured.division.toUpperCase()}
              </p>
              <p className="featured-links">
                {featured.href && (
                  <a href={featured.href} target="_blank" rel="noreferrer">
                    {featured.linkLabel || "Visit Live Project"}{" "}
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
                <a href="#/work">
                  Explore all {projects.length} projects{" "}
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </p>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="project-grid">
            {rest.map((project, i) => (
              <article
                className="project-card"
                key={project.id}
                data-reveal
                data-reveal-delay={i * 80}
              >
                <p className="card-label">
                  {project.status} • {project.division.toUpperCase()}
                </p>
                <h3>{project.title}</h3>
                <p className="card-body">{project.summary}</p>
                <div className="project-stack-row">
                  {project.stack.map((tag) => (
                    <span className="stack-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-foot-wrap">
                  <p className="project-foot">
                    <span>CSEC ASTU Engineering</span>
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noreferrer">
                        {project.linkLabel || "Open ↗"}
                      </a>
                    ) : (
                      <a href="#/work">View directory →</a>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="division-explorer" data-reveal>
          <div className="division-explorer-head">
            <p className="card-label" style={{ margin: 0 }}>
              DIVISION EXPLORER • FIVE SPECIALIZED TRACKS
            </p>
            <a className="events-manage-link" href="#/work">
              Explore full directory →
            </a>
          </div>
          <DivisionAccordion />
        </div>
      </div>
    </section>
  );
}
