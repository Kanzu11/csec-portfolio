import type { ClubProject } from "../data/projects";

/**
 * Shared project card rendered on the Work & Divisions page and inside
 * the Admin Studio preview so admins see the exact visitor-facing card.
 */
export default function ProjectCard({ project }: { project: ClubProject }) {
  return (
    <article className="project-card">
      <p className="card-label">
        {project.status || "CLUB PROJECT"} // {project.division.toUpperCase()}
      </p>
      <h3>{project.title || "Untitled project"}</h3>
      <p className="card-body">{project.summary}</p>
      {project.stack.length > 0 && (
        <div className="project-stack-row">
          {project.stack.map((tag) => (
            <span className="stack-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="project-foot-wrap">
        <p className="project-foot">
          <span>CSEC ASTU // {project.division}</span>
          {project.href ? (
            <a href={project.href} target="_blank" rel="noreferrer">
              {project.linkLabel || "Visit Live Project"}{" "}
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : (
            <span>Open Club Initiative</span>
          )}
        </p>
      </div>
    </article>
  );
}
