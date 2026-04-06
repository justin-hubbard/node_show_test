import { Link } from "react-router-dom";
import { topics, projects } from "../data/portfolio";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <header className="home-hero">
        <h1 className="home-name">Your Name</h1>
        <p className="home-tagline">
          Creative technologist. Interactive work at the intersection of code and art.
        </p>
      </header>

      <section className="home-topics">
        <h2 className="section-label">Topics</h2>
        <div className="topic-grid">
          {topics.map((topic) => (
            <Link
              key={topic.id}
              to={`/topics/${topic.id}`}
              className="topic-card"
              style={{ "--accent": topic.accent }}
            >
              <span className="topic-card-title">{topic.title}</span>
              <span className="topic-card-desc">{topic.description}</span>
              <span className="topic-card-count">
                {topic.projects.length} project{topic.projects.length !== 1 ? "s" : ""}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-recent">
        <h2 className="section-label">All Projects</h2>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <Link to={`/projects/${project.id}`} className="project-list-item">
                <span className="pli-title">{project.title}</span>
                <span className="pli-tags">
                  {project.tags?.map((t) => t).join(" · ")}
                </span>
                <span className="pli-year">{project.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
