import { Link, useNavigate } from "react-router-dom";
import { getTopic } from "../data/portfolio";
import "./ProjectLayout.css";

/**
 * ProjectLayout
 * -------------
 * Wraps every project page with consistent chrome:
 *   - back navigation to the parent topic
 *   - project title, year, tags
 *   - an interactive area slot (your sketch/canvas goes here as children)
 *   - a description area below
 *
 * Props:
 *   project     — project object from portfolio.js
 *   children    — the interactive content (P5Wrapper, canvas, iframe, etc.)
 *   description — optional JSX for extended description below the interactive area
 */
export default function ProjectLayout({ project, children, description }) {
  const navigate = useNavigate();
  const topic = project?.topic ? getTopic(project.topic) : null;
  const accent = topic?.accent ?? "#ffffff";

  return (
    <div className="project-layout">
      <nav className="project-nav">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        {topic && (
          <Link className="topic-crumb" to={`/topics/${topic.id}`} style={{ color: accent }}>
            {topic.title}
          </Link>
        )}
      </nav>

      <header className="project-header">
        <h1 className="project-title">{project?.title}</h1>
        <div className="project-meta">
          {project?.year && <span className="year">{project.year}</span>}
          {project?.tags?.map((tag) => (
            <span key={tag} className="tag" style={{ borderColor: accent, color: accent }}>
              {tag}
            </span>
          ))}
        </div>
        {project?.description && (
          <p className="project-blurb">{project.description}</p>
        )}
      </header>

      <div className="project-interactive">{children}</div>

      {description && <div className="project-description">{description}</div>}
    </div>
  );
}
