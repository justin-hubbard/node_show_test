import { Link, useParams, Navigate } from "react-router-dom";
import { getTopic, getProjectsForTopic } from "../../data/portfolio";
import "./TopicPage.css";

export default function TopicPage() {
  const { topicId } = useParams();
  const topic = getTopic(topicId);

  if (!topic) return <Navigate to="/" replace />;

  const projects = getProjectsForTopic(topicId);

  return (
    <div className="topic-page">
      <nav className="topic-nav">
        <Link to="/" className="back-btn">← Home</Link>
      </nav>

      <header className="topic-header" style={{ "--accent": topic.accent }}>
        <h1 className="topic-title" style={{ color: topic.accent }}>{topic.title}</h1>
        <p className="topic-description">{topic.description}</p>
      </header>

      {projects.length === 0 ? (
        <p className="empty-state">No projects yet — check back soon.</p>
      ) : (
        <div className="topic-projects">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="project-card"
              style={{ "--accent": topic.accent }}
            >
              <div className="pc-preview">
                {/* Thumbnail placeholder — swap with an <img> if you add previews */}
                <div className="pc-preview-placeholder" />
              </div>
              <div className="pc-info">
                <span className="pc-title">{project.title}</span>
                <span className="pc-desc">{project.description}</span>
                <div className="pc-tags">
                  {project.tags?.map((tag) => (
                    <span key={tag} className="pc-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
