import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function About() {
  const { quickFacts, skillsMarquee1, skillsMarquee2 } = PORTFOLIO_DATA;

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

  const factIcons = [
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
      </svg>
    ),
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
    (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    )
  ];

  return (
    <section className="section-padding" id="about">
      <div className="container">
        
        <div className="section-header reveal active">
          <span className="section-tag">01 // BIOGRAPHY & EXPERTISE</span>
          <h2 className="section-title">Engineering with <span className="text-gradient">Precision & Vision</span></h2>
          <p className="section-subtitle">Dedicated computer science student driven by computational curiosity, mathematical rigor, and continuous learning.</p>
        </div>

        <div className="about-grid">
          {/* Left: Glowing Aurora Portrait Frame & Bento Facts */}
          <div className="about-profile-card reveal active">
            <div className="profile-frame-wrap">
              <div
                className="profile-img-wrap tilt-card"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img src="/assets/images/profile.jpg" alt="Rahul Kumar Portrait" loading="lazy" />
                <div className="profile-overlay-glow"></div>
              </div>
              <div className="profile-glow-ring"></div>
            </div>

            <div className="quick-facts-grid">
              {quickFacts.map((fact, i) => (
                <div
                  key={i}
                  className="fact-card tilt-card"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="fact-header">
                    <span className="fact-icon">{factIcons[i % factIcons.length]}</span>
                    <span className="fact-title font-mono">{fact.title}</span>
                  </div>
                  <span className="fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Bio Narrative & Philosophy Cards */}
          <div className="about-details reveal active">
            <div className="about-quote-box">
              <span className="quote-mark">“</span>
              <p className="about-bio-lead">
                Driven by a strong mathematical foundation and deep curiosity for how software can automate complex real-world workflows.
              </p>
            </div>

            <p className="about-bio-body">
              I am a B.Tech Computer Science student at <strong>Lovely Professional University (LPU), Punjab</strong> (Batch 2025–2029) with a current CGPA of <strong>8.2</strong>. My technical journey is anchored in core programming with Python, C, C++, and modern web technologies like React, Node.js, and HTML5/CSS3.
            </p>

            <p className="about-bio-body">
              With a <strong>90% score in Class 12th (including 92% in Mathematics)</strong> and industry certifications from LinkedIn Learning in Generative AI (GPT-4) and Infosys Springboard in Python, I actively build creative software projects and automation systems that merge computational rigor with elegant, intuitive human interaction.
            </p>

            {/* Core Values / Pillar Chips */}
            <div className="about-pillars-wrap">
              <div className="pillar-chip">
                <span className="status-dot"></span>
                <span>Algorithm Design & Logic</span>
              </div>
              <div className="pillar-chip">
                <span className="status-dot" style={{ background: 'var(--color-primary)' }}></span>
                <span>Automation Testing Systems</span>
              </div>
              <div className="pillar-chip">
                <span className="status-dot" style={{ background: 'var(--color-secondary)' }}></span>
                <span>Full-Stack Web Architecture</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Infinite Dual-Direction Skills Marquee */}
      <div style={{ marginTop: 'var(--space-16)' }}>
        <div className="marquee-container" data-cursor="hover" data-cursor-label="PAUSE">
          <div className="marquee-track">
            {skillsMarquee1.concat(skillsMarquee1).map((skill, idx) => (
              <span key={idx} className="marquee-item font-mono">
                <span className="marquee-item-dot"></span>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="marquee-container" style={{ marginTop: 'var(--space-4)' }} data-cursor="hover" data-cursor-label="PAUSE">
          <div className="marquee-track marquee-track-reverse">
            {skillsMarquee2.concat(skillsMarquee2).map((skill, idx) => (
              <span key={idx} className="marquee-item font-mono">
                <span className="marquee-item-dot" style={{ background: 'var(--color-primary)' }}></span>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
