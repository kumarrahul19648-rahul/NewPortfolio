import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const eduIcons = [
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
      </svg>
    ),
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ),
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="7"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
      </svg>
    )
  ];

  return (
    <section className="section-padding" id="education">
      <div className="container">
        
        <div className="section-header reveal active">
          <span className="section-tag">03 // ACADEMIC ROADMAP</span>
          <h2 className="section-title">Education & <span className="text-gradient">Qualifications</span></h2>
          <p className="section-subtitle">Rigorous analytical and computational education foundation across university and senior secondary schooling.</p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-track"></div>

          {education.map((edu, idx) => (
            <div key={idx} className="timeline-item reveal active">
              <div className="timeline-dot">
                <span className="timeline-dot-inner"></span>
              </div>

              <div
                className="timeline-card tilt-card"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="timeline-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div
                      className="btn-icon"
                      style={{
                        background: idx === 0 ? 'var(--color-primary-light)' : idx === 1 ? 'var(--color-secondary-light)' : 'rgba(251, 191, 36, 0.12)',
                        color: idx === 0 ? 'var(--color-primary)' : idx === 1 ? 'var(--color-secondary)' : 'var(--color-accent-gold)'
                      }}
                    >
                      {eduIcons[idx % eduIcons.length]}
                    </div>
                    <div>
                      <h3 className="timeline-role">{edu.degree}</h3>
                      <span className="timeline-company">{edu.institution}</span>
                    </div>
                  </div>
                  
                  <span className="timeline-period font-mono">{edu.period}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                  <span
                    className="timeline-score-badge font-mono"
                    style={{
                      color: idx === 0 ? 'var(--color-success)' : idx === 1 ? 'var(--color-primary)' : 'var(--color-secondary)',
                      borderColor: idx === 0 ? 'rgba(16, 185, 129, 0.4)' : idx === 1 ? 'rgba(99, 102, 241, 0.4)' : 'rgba(6, 182, 212, 0.4)',
                      background: idx === 0 ? 'rgba(16, 185, 129, 0.1)' : idx === 1 ? 'rgba(99, 102, 241, 0.1)' : 'rgba(6, 182, 212, 0.1)'
                    }}
                  >
                    ★ {edu.score}
                  </span>
                </div>

                <p className="timeline-desc">{edu.description}</p>

                {edu.tags && (
                  <div className="project-tech-list">
                    {edu.tags.map((t, tIdx) => (
                      <span key={tIdx} className="tech-pill font-mono">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
