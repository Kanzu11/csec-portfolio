import { useEffect, useMemo, useState } from "react";
import SectionHead from "../components/SectionHead";
import ProjectCard from "../components/ProjectCard";
import { ACHIEVEMENTS, DIVISIONS } from "../data/content";
import {
  PROJECTS_STORAGE_KEY,
  getPublicProjects,
  type ClubProject,
} from "../data/projects";
import { DivisionMotionIcon } from "../components/MotionIcons";

export default function WorkPage() {
  const [projects, setProjects] = useState<ClubProject[]>(() => getPublicProjects());
  const [divisionFilter, setDivisionFilter] = useState<string>("All");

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

  const divisionNames = useMemo(() => ["All", ...DIVISIONS.map((d) => d.title)], []);

  const filteredProjects = useMemo(() => {
    if (divisionFilter === "All") return projects;
    return projects.filter((p) => p.division === divisionFilter);
  }, [projects, divisionFilter]);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
            OUR WORK &amp; DIVISIONS
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "140ms" }}>
            Work that ships. Divisions that teach.
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "260ms" }}>
            Five specialized divisions, one engineering culture. Members design, build, compete,
            and defend—with public proof across national contests, CTF podiums, and live campus
            infrastructure.
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "380ms" }}>
            <a className="btn btn-dark" href="#/partner">
              Partner With Us <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-outline" href="#events">
              Upcoming Events
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="THE DIVISIONS"
            title="Five Ways to Build Here"
            note="Every member joins a division, learns with a peer cohort, and ships work the club can stand behind."
          />
          <div className="division-grid">
            {DIVISIONS.map((division, i) => (
              <article
                className="division-card"
                key={division.id}
                data-reveal
                data-reveal-delay={(i % 3) * 70}
              >
                <span className="photo-frame division-photo">
                  <img
                    src={division.image}
                    alt={division.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: division.position }}
                  />
                </span>
                <div className="division-copy">
                  <div className="division-card-head">
                    <span className="motion-icon-badge motion-icon-badge-sm">
                      <DivisionMotionIcon id={division.id} size={18} />
                    </span>
                    <p className="card-label" style={{ margin: 0 }}>
                      {String(i + 1).padStart(2, "0")} • {division.tag}
                    </p>
                  </div>
                  <h3>{division.title}</h3>
                  <p className="card-body">{division.summary}</p>
                  <p className="division-cadence">{division.cadence}</p>
                  <p className="division-caption">{division.caption}</p>
                </div>
              </article>
            ))}
            <article className="division-card division-card-cta" data-reveal data-reveal-delay={140}>
              <div className="division-copy">
                <p className="card-label">FOR COMPANIES &amp; MENTORS</p>
                <h3>Meet all five in one visit.</h3>
                <p className="card-body">
                  Pair your senior engineers with a division for workshops, judge a campus
                  hackathon, or recruit across cohorts from Adama Science and Technology
                  University.
                </p>
                <p className="featured-links" style={{ marginTop: "auto", paddingTop: "24px" }}>
                  <a href="#/partner">
                    Plan a partnership <span className="btn-arrow" aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="PROOF, NOT PROMISES"
            title="What the Club Has Done"
            note="Three verifiable results: a national contest hosted on campus, national podium finishes, and live software."
          />
          <div className="proof-grid proof-grid-page">
            {ACHIEVEMENTS.map((item, i) => (
              <article className="proof-item" key={item.id} data-reveal data-reveal-delay={i * 75}>
                <p className="card-label">{item.tag}</p>
                <h3>{item.title}</h3>
                <p className="card-body">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="CLUB PROJECTS"
            title="Built by Members"
            note="Production university platforms, developer tooling, and student-engineered applications built across our five divisions."
          />

          <div className="filter-pills" role="group" aria-label="Filter projects by division">
            {divisionNames.map((name) => {
              const matchedDiv = DIVISIONS.find((d) => d.title === name);
              return (
                <button
                  key={name}
                  type="button"
                  className={`filter-pill${divisionFilter === name ? " is-active" : ""}`}
                  onClick={() => setDivisionFilter(name)}
                >
                  {matchedDiv && <DivisionMotionIcon id={matchedDiv.id} size={14} />}
                  <span>
                    {name === "All" ? `All Divisions (${projects.length})` : name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="project-grid project-grid-page">
            {filteredProjects.map((project, i) => (
              <div key={project.id} data-reveal data-reveal-delay={(i % 2) * 70}>
                <ProjectCard project={project} />
              </div>
            ))}
            {filteredProjects.length === 0 && (
              <article className="project-card">
                <p className="card-label">EMPTY FILTER</p>
                <h3>No published projects in {divisionFilter} yet</h3>
                <p className="card-body">
                  No published projects are listed under {divisionFilter} yet.
                </p>
                <p className="featured-links">
                  <button
                    type="button"
                    className="partner-track-btn"
                    onClick={() => setDivisionFilter("All")}
                  >
                    Show all projects →
                  </button>
                </p>
              </article>
            )}
            <article className="project-card project-card-cta" data-reveal data-reveal-delay={70}>
              <p className="card-label">YOUR PROJECT HERE</p>
              <h3>Offer a real engineering brief.</h3>
              <p className="card-body">
                Bring a scoped problem from your team and let a CSEC ASTU division build a
                working solution with mentors reviewing every milestone.
              </p>
              <p className="featured-links">
                <a href="#/partner">
                  Start the conversation <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
