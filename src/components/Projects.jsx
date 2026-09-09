import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Projects({ onOpenCaseStudy, soundEnabled, onOpenSearch }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { projects } = PORTFOLIO_DATA;

  // Filter projects by category and text search query
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
    if (!matchesCategory) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    const titleMatch = p.title.toLowerCase().includes(q);
    const descMatch = p.description.toLowerCase().includes(q);
    const tagMatch = p.tags && p.tags.some((t) => t.toLowerCase().includes(q));
    const roleMatch = p.role && p.role.toLowerCase().includes(q);
    return titleMatch || descMatch || tagMatch || roleMatch;
  });

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'fullstack', label: 'Python & Systems', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Web & UI', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'mobile', label: 'AI & Innovation', count: projects.filter(p => p.category === 'mobile').length }
  ];

  const handleFilterClick = (filterId) => {
    playSound.click(soundEnabled);
    setActiveFilter(filterId);
  };

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section className="section-padding" id="projects">
      <div className="container">
        
        <div className="section-header reveal active">
          <span className="section-tag">02 // PORTFOLIO ARCHIVE</span>
          <h2 className="section-title">Featured <span className="text-gradient">Projects & Systems</span></h2>
          <p className="section-subtitle">Engineered applications, automated test harnesses, and intelligent software systems built with Python, C++, React, and Node.js.</p>
        </div>

        {/* Project Search Bar & Global Spotlight Link */}
        <div className="projects-search-toolbar reveal active">
          <div className="projects-search-input-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              className="projects-search-input"
              placeholder="Search projects by name, keyword, or tech stack (e.g. Python, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter projects"
            />
            {searchQuery && (
              <button
                className="projects-search-clear"
                onClick={() => {
                  setSearchQuery('');
                  playSound.click(soundEnabled);
                }}
                title="Clear search filter"
              >
                ✕
              </button>
            )}
          </div>

          <button
            className="projects-spotlight-link-btn"
            onClick={() => {
              playSound.click(soundEnabled);
              if (onOpenSearch) onOpenSearch();
            }}
            title="Open Global Spotlight Search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
            <span>Spotlight Search</span>
            <kbd className="font-mono">⌘K</kbd>
          </button>
        </div>

        {/* Category Filters */}
        <div className="filter-tabs reveal active">
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => handleFilterClick(f.id)}
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              <span>{f.label}</span>
              <span className="filter-count-badge font-mono">{f.count}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="projects-grid" id="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card-wrapper reveal active">
                <article
                  className="project-card tilt-card"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  data-cursor="view"
                  data-cursor-label="EXPLORE"
                >
                  {/* Cyberpunk Stylish Corner Accents */}
                  <span className="card-corner corner-tl"></span>
                  <span className="card-corner corner-br"></span>

                  <div className="project-thumbnail">
                    <img src={project.coverImage} alt={project.title} loading="lazy" />
                    <div className="thumbnail-glass-overlay"></div>
                    <span className="project-metric-badge font-mono">{project.metric}</span>
                  </div>

                  <div className="project-body">
                    <div className="project-meta">
                      <span className="project-category font-mono">
                        <span className="category-indicator-dot"></span>
                        {project.categoryLabel}
                      </span>
                      <span className="project-role">{project.role}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech-list">
                      {project.tags.map((t, idx) => (
                        <span key={idx} className="tech-pill font-mono">{t}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          playSound.click(soundEnabled);
                          onOpenCaseStudy(project);
                        }}
                        aria-label={`Read case study for ${project.title}`}
                      >
                        <span>Deep Dive</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>

                      <div className="project-action-links">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-link"
                            onClick={() => playSound.click(soundEnabled)}
                          >
                            <span>Demo</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-link"
                            onClick={() => playSound.click(soundEnabled)}
                          >
                            <span>Source</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="16 18 22 12 16 6"></polyline>
                              <polyline points="8 6 2 12 8 18"></polyline>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="projects-no-results">
            <p>No projects matching "{searchQuery}" in this category.</p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', marginTop: 'var(--space-3)' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setSearchQuery('')}
              >
                Clear Search Filter
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (onOpenSearch) onOpenSearch();
                }}
              >
                Search Entire Portfolio (⌘K)
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
