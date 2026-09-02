import React, { useEffect } from 'react';
import { playSound } from '../utils/audio';

export default function CaseStudyModal({ project, onClose, soundEnabled }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target.classList.contains('modal-backdrop')) {
          playSound.click(soundEnabled);
          onClose();
        }
      }}
    >
      <div className="modal-container">
        <button
          className="modal-close-btn"
          onClick={() => {
            playSound.click(soundEnabled);
            onClose();
          }}
          aria-label="Close dialog"
        >
          ✕
        </button>

        <img
          className="modal-header-img"
          src={project.coverImage}
          alt={`${project.title} cover`}
        />

        <div className="modal-content">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              <span className="project-category font-mono">{project.categoryLabel}</span>
              <span className="project-metric-badge" style={{ position: 'static' }}>{project.metric}</span>
            </div>
            <h2 id="modal-title" style={{ marginBottom: 'var(--space-1)' }}>{project.title}</h2>
            <span className="project-role" style={{ fontSize: 'var(--text-sm)' }}>Role: {project.role}</span>
          </div>

          <div className="modal-box">
            <h4 className="modal-section-title">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              Project Overview
            </h4>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
              {project.caseStudy?.overview || project.description}
            </p>
          </div>

          <div className="modal-grid-2">
            <div className="modal-box">
              <h4 className="modal-section-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                The Challenge & Problem
              </h4>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                {project.caseStudy?.problem}
              </p>
            </div>

            <div className="modal-box">
              <h4 className="modal-section-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                The Engineering Solution
              </h4>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                {project.caseStudy?.solution}
              </p>
            </div>
          </div>

          <div className="modal-box">
            <h4 className="modal-section-title">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              System Architecture
            </h4>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
              {project.caseStudy?.architecture}
            </p>
          </div>

          <div className="modal-box">
            <h4 className="modal-section-title">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
              Key Outcome & Impact
            </h4>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
              {project.caseStudy?.impact}
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dim)', marginBottom: 'var(--space-3)' }}>
              Technologies Used
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {project.tags?.map((t, idx) => (
                <span key={idx} className="tech-pill font-mono">{t}</span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)' }}>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <span>View Project</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <span>Source Code</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
