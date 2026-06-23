import React, { useState } from 'react';
import { ExternalLink, Search, X, FolderCode } from 'lucide-react';
import { Github } from './Icons';
import { projects } from '../utils/data';

const categories = ['All', 'Fullstack', 'Web', 'AI', 'Mobile'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null); // For modal

  // Filtering logic
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        {/* Filters & Search Bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            marginBottom: '3rem',
          }}
          className="filters-row"
        >
          {/* Category Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.5rem',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '1px solid var(--border-color)',
                  background: activeCategory === cat ? 'var(--accent-grad)' : 'var(--bg-card)',
                  color: activeCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div
            style={{
              position: 'relative',
              maxWidth: '400px',
              width: '100%',
              margin: '0 auto',
            }}
          >
            <input
              type="text"
              placeholder="Search projects or technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                borderRadius: '0.75rem',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--accent-purple)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
            />
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid-3">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="glass-card"
              onClick={() => setSelectedProject(project)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                cursor: 'pointer',
                padding: '1.5rem',
              }}
            >
              {/* Card visual top */}
              <div
                style={{
                  height: '140px',
                  borderRadius: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Background decorative gradient glow */}
                <div
                  style={{
                    position: 'absolute',
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: idx % 2 === 0 ? 'var(--accent-purple)' : 'var(--accent-cyan)',
                    opacity: 0.15,
                    filter: 'blur(20px)',
                  }}
                />
                <FolderCode size={40} className="text-gradient" />
                <span
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-primary)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '0.25rem',
                    border: '1px solid var(--border-color)',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {project.category}
                </span>
              </div>

              {/* Title & Description */}
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  marginBottom: '0.5rem',
                  color: 'var(--text-primary)',
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  lineHeight: 1.5,
                  marginBottom: '1.25rem',
                  flexGrow: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {project.description}
              </p>

              {/* Technology Tags */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.4rem',
                  marginBottom: '1rem',
                }}
              >
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '0.15rem 0.45rem',
                      borderRadius: '0.25rem',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>

              {/* Card Footer Links */}
              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '0.75rem',
                }}
                onClick={(e) => e.stopPropagation()} // Prevent modal trigger on link click
              >
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.2s ease',
                  }}
                  className="project-link"
                >
                  <Github size={14} />
                  Code
                </a>
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.2s ease',
                  }}
                  className="project-link"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '1.1rem' }}>No projects found matching your criteria.</p>
          </div>
        )}

        {/* Modal Overlay Detail */}
        {selectedProject && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(5, 8, 16, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '1rem',
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="glass-card"
              style={{
                maxWidth: '600px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                cursor: 'default',
                padding: '2.5rem 2rem 2rem 2rem',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  color: 'var(--text-primary)',
                  padding: '0.25rem',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <X size={18} />
              </button>

              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--accent-purple)',
                  letterSpacing: '0.05em',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {selectedProject.category} Project
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  marginTop: '0.25rem',
                  marginBottom: '1rem',
                  color: 'var(--text-primary)',
                }}
              >
                {selectedProject.title}
              </h3>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                  fontSize: '1rem',
                  marginBottom: '1.5rem',
                }}
              >
                {selectedProject.description}
              </p>

              {/* Technologies */}
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  marginBottom: '0.5rem',
                }}
              >
                Technologies Used:
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '2rem',
                }}
              >
                {selectedProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--accent-cyan)',
                      background: 'rgba(6, 182, 212, 0.08)',
                      border: '1px solid rgba(6, 182, 212, 0.15)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '0.35rem',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  <Github size={18} />
                  GitHub Repository
                </a>
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  <ExternalLink size={18} />
                  Live Website
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .filters-row {
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: center !important;
          }
        }
        .project-link:hover {
          color: var(--accent-purple) !important;
        }
      `}</style>
    </section>
  );
}
