import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Certifications({ soundEnabled }) {
  const { certifications } = PORTFOLIO_DATA;
  const [activeCertModal, setActiveCertModal] = useState(null);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section className="section-padding" id="certifications">
      <div className="container">
        
        <div className="section-header reveal active">
          <span className="section-tag">04 // CREDENTIALS & ACHIEVEMENTS</span>
          <h2 className="section-title">Industry <span className="text-gradient">Certifications</span></h2>
          <p className="section-subtitle">Official verified certificates from LinkedIn Learning and Infosys Springboard validating expertise in Generative AI and Python programming.</p>
        </div>

        <div className="testimonials-grid">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id || idx}
              className="card card-hover testimonial-card tilt-card reveal active"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
            >
              {/* Certificate Preview Image (Click to Expand) */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  background: '#04050a',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  playSound.click(soundEnabled);
                  setActiveCertModal(cert);
                }}
                title="Click to view full certificate"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} Certificate`}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.4s ease' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  className="cert-hover-overlay"
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                >
                  <span className="btn btn-primary btn-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    <span>View Full Certificate</span>
                  </span>
                </div>
              </div>

              {/* Certificate Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  <span
                    className="section-tag"
                    style={{
                      padding: '0.25rem 0.65rem',
                      fontSize: 'var(--text-2xs)',
                      color: idx === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
                      background: idx === 0 ? 'var(--color-primary-light)' : 'var(--color-secondary-light)',
                      borderColor: idx === 0 ? 'rgba(99, 102, 241, 0.3)' : 'rgba(6, 182, 212, 0.3)'
                    }}
                  >
                    {cert.issuer}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-dim)' }}>
                    {cert.date}
                  </span>
                </div>

                <h3 style={{ fontSize: 'var(--text-xl)', color: 'var(--text-heading)' }}>
                  {cert.title}
                </h3>
                
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {cert.description}
                </p>

                {/* Skills covered chips */}
                {cert.skills && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-1)' }}>
                    {cert.skills.map((s, sIdx) => (
                      <span key={sIdx} className="tech-pill font-mono">{s}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Author & Action buttons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)' }}>
                <div className="testimonial-author">
                  <div
                    className="btn-icon"
                    style={{
                      background: idx === 0 ? 'var(--color-primary-light)' : 'var(--color-secondary-light)',
                      color: idx === 0 ? 'var(--color-primary)' : 'var(--color-secondary)'
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className="author-name">{cert.issuer} Verified</h4>
                    <p className="author-title">{cert.badge}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      download="Infosys_Python_Certificate.pdf"
                      className="btn btn-secondary btn-sm"
                      onClick={() => playSound.click(soundEnabled)}
                      title="Download Certificate PDF"
                    >
                      <span>PDF</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                      </svg>
                    </a>
                  )}

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      onClick={() => playSound.click(soundEnabled)}
                    >
                      <span>Verify</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      {activeCertModal && (
        <div
          className="modal-backdrop is-open"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target.classList.contains('modal-backdrop')) {
              playSound.click(soundEnabled);
              setActiveCertModal(null);
            }
          }}
        >
          <div className="modal-container" style={{ maxWidth: '960px', padding: 'var(--space-6)' }}>
            <button
              className="modal-close-btn"
              onClick={() => {
                playSound.click(soundEnabled);
                setActiveCertModal(null);
              }}
              aria-label="Close dialog"
            >
              ✕
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', paddingRight: 'var(--space-12)' }}>
              <div>
                <span className="section-tag" style={{ marginBottom: '0.25rem' }}>{activeCertModal.issuer} Certificate</span>
                <h3 style={{ fontSize: 'var(--text-xl)', color: 'var(--text-heading)' }}>{activeCertModal.title}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-dim)' }}>
                  Awarded to: <strong style={{ color: 'var(--text-main)' }}>{activeCertModal.recipient}</strong> • {activeCertModal.date}
                </p>
              </div>
            </div>

            <div style={{ width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: '#000000', border: '1px solid var(--border-subtle)', marginBottom: 'var(--space-4)' }}>
              <img
                src={activeCertModal.image}
                alt={`${activeCertModal.title} Full View`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-dim)' }}>
                {activeCertModal.certId && (
                  <span>Certificate ID: <code style={{ color: 'var(--color-primary)' }}>{activeCertModal.certId}</code></span>
                )}
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                {activeCertModal.pdfUrl && (
                  <a
                    href={activeCertModal.pdfUrl}
                    target="_blank"
                    download
                    className="btn btn-primary btn-sm"
                  >
                    <span>Download PDF</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                  </a>
                )}
                {activeCertModal.verifyUrl && (
                  <a
                    href={activeCertModal.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <span>Verify Online</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
