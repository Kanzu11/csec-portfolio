import SectionHead from "../components/SectionHead";
import { ACHIEVEMENTS, DIVISIONS, PROJECTS } from "../data/content";

/**
 * Work and Divisions page. Content comes from the club content seed:
 * five divisions, three achievements, and project titles with a
 * neutral line until the team writes verified project summaries.
 */
export default function WorkPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow hero-in" style={{ animationDelay: "60ms" }}>
            OUR WORK AND DIVISIONS
          </p>
          <h1 className="page-title hero-in" style={{ animationDelay: "160ms" }}>
            Work that ships. Divisions that teach.
          </h1>
          <p className="page-lede hero-in" style={{ animationDelay: "280ms" }}>
            Five divisions, one club. Members design, build, compete, and defend, and the proof
            is public: a national contest hosted at ASTU, results on national stages, and
            software the campus uses every day.
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "400ms" }}>
            <a className="btn btn-dark" href="#/partner">
              Partner With Us <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-outline" href="#events">
              See Our Events
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="THE DIVISIONS"
            title="Five Ways to Build Here"
            note="Every member joins a division, learns with a cohort, and ships work the club can point to."
          />
          <div className="division-grid">
            {DIVISIONS.map((division, i) => (
              <article
                className="division-card"
                key={division.id}
                data-reveal
                data-reveal-delay={(i % 3) * 80}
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
                  <p className="card-label">DIVISION {String(i + 1).padStart(2, "0")}</p>
                  <h3>{division.title}</h3>
                  <p className="card-body">{division.summary}</p>
                  <p className="division-caption">{division.caption}</p>
                </div>
              </article>
            ))}
            <article className="division-card division-card-cta" data-reveal data-reveal-delay={160}>
              <div className="division-copy">
                <p className="card-label">NOT SURE WHERE YOU FIT?</p>
                <h3>Start with one session.</h3>
                <p className="card-body">
                  Come to a workshop, meet the divisions in person, and pick the room where you
                  want to learn. Companies can meet all five in one visit.
                </p>
                <p className="featured-links">
                  <a href="#/partner">
                    Plan a visit <span className="btn-arrow" aria-hidden="true">→</span>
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
            note="Three results a partner can check: a national contest, national stages, and live campus software."
          />
          <div className="proof-grid proof-grid-page">
            {ACHIEVEMENTS.map((item, i) => (
              <article className="proof-item" key={item.id} data-reveal data-reveal-delay={i * 80}>
                <p className="card-label">{String(i + 1).padStart(2, "0")}</p>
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
            note="Project titles from the club. Full project stories are being written and verified by the team."
          />
          <div className="project-grid project-grid-page">
            {PROJECTS.map((project, i) => (
              <article
                className="project-card"
                key={project.id}
                data-reveal
                data-reveal-delay={(i % 2) * 80}
              >
                <p className="card-label">CLUB PROJECT {String(i + 1).padStart(2, "0")}</p>
                <h3>{project.title}</h3>
                <p className="card-body">{project.note}</p>
                {project.href && (
                  <p className="featured-links">
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.linkLabel} <span className="btn-arrow" aria-hidden="true">↗</span>
                    </a>
                  </p>
                )}
              </article>
            ))}
            <article className="project-card project-card-cta" data-reveal data-reveal-delay={80}>
              <p className="card-label">YOUR PROJECT HERE</p>
              <h3>Offer a real project.</h3>
              <p className="card-body">
                Bring a real problem from your team and let a division build the answer with
                mentors reviewing along the way.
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
