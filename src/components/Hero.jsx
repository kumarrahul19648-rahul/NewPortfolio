import React from 'react';
import { playSound } from '../utils/audio';

export default function Hero({ soundEnabled, onScrollToProjects, onScrollToEducation }) {
  // Helper to split words into kinetic letters with hover effects
  const renderKineticText = (text, customClass = '') => {
    return text.split('').map((char, index) => {
      if (char === ' ') {
        return <span key={index} className="char-space">&nbsp;</span>;
      }
      return (
        <span
          key={index}
          className={`char-kinetic ${customClass}`}
          onMouseEnter={() => playSound.hover(soundEnabled)}
        >
          {char}
        </span>
      );
    });
  };

  const handleGoToEducation = () => {
    playSound.click(soundEnabled);
    if (onScrollToEducation) {
      onScrollToEducation();
    } else {
      const el = document.getElementById('education');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoToProjects = () => {
    playSound.click(soundEnabled);
    if (onScrollToProjects) {
      onScrollToProjects();
    } else {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const coreSkills = [
    { label: 'Python', icon: '🐍', color: '#38bdf8' },
    { label: 'React 18', icon: '⚛️', color: '#61dafb' },
    { label: 'Node.js', icon: '🟢', color: '#4ade80' },
    { label: 'C / C++', icon: '⚡', color: '#a855f7' },
    { label: 'SQLite / SQL', icon: '💾', color: '#06b6d4' },
    { label: 'Automation Testing', icon: '🛡️', color: '#ec4899' },
    { label: 'Generative AI', icon: '🤖', color: '#818cf8' }
  ];

  return (
    <section className="hero-section" id="hero">
      {/* Cinematic Giant Background Lettering Watermark */}
      <div className="hero-watermark font-hero" aria-hidden="true">
        KUMAR
      </div>

      {/* Radiant Background Ambient Aura Glows */}
      <div className="hero-aura-glow hero-aura-primary" aria-hidden="true"></div>
      <div className="hero-aura-glow hero-aura-secondary" aria-hidden="true"></div>

      <div className="container">
        
        {/* Top HUD Telemetry & Status */}
        <div className="hero-meta-top reveal active">
          <div className="hero-hud-telemetry font-mono">
            <span className="hud-badge">[SYS_ACTIVE: ONLINE]</span>
            <span className="hero-coordinates">
              LAT: 31.2554° N • LNG: 75.7049° E // LPU PUNJAB
            </span>
          </div>

          <div className="availability-badge">
            <span className="status-dot"></span>
            <span className="font-mono">AVAILABLE FOR SOFTWARE DEV & AI ROLES</span>
          </div>
        </div>

        {/* 2-Column Hero Grid: Left Narrative + Right Education Showcase */}
        <div className="hero-split-grid">
          
          {/* Left Column: Headline, Bio, Tech Stack & Action CTAs */}
          <div className="hero-content-col reveal active">
            
            {/* Dynamic Intro Pill */}
            <div className="hero-tag-pill font-mono">
              <span className="hero-tag-sparkle">🎓</span>
              <span className="hero-tag-text">LOVELY PROFESSIONAL UNIVERSITY • B.TECH CSE</span>
            </div>

            {/* Main Headline with Kinetic Lettering */}
            <div className="hero-headline-wrap">
              <h1 className="hero-title-main font-hero" aria-label="Rahul Kumar Software Developer">
                <div className="hero-line hero-line-1">
                  {renderKineticText("RAHUL KUMAR")}
                </div>
                <div className="hero-line hero-line-2">
                  <span className="text-gradient shimmer-text">
                    {renderKineticText("SOFTWARE")}
                  </span>
                </div>
                <div className="hero-line hero-line-3 font-cinematic-alt">
                  {renderKineticText("DEVELOPER.")}
                </div>
              </h1>
            </div>

            {/* Editorial Subtitle */}
            <p className="hero-subtitle">
              <strong style={{ color: 'var(--text-heading)', fontWeight: 700 }}>Computer Science Undergraduate</strong> at <span className="text-highlight">Lovely Professional University (LPU), Punjab</span>. Specializing in high-performance software systems, automated test verification frameworks, and modern full-stack web applications with <span className="text-highlight">Python</span>, <span className="text-highlight">C/C++</span>, <span className="text-highlight">React 18</span>, and <span className="text-highlight">Node.js</span>.
            </p>

            {/* Core Tech Stack Badges */}
            <div className="hero-tech-pills">
              {coreSkills.map((skill) => (
                <span
                  key={skill.label}
                  className="hero-tech-pill"
                  onMouseEnter={() => playSound.hover(soundEnabled)}
                  style={{ '--pill-accent': skill.color }}
                >
                  <span className="tech-pill-icon">{skill.icon}</span>
                  <span>{skill.label}</span>
                </span>
              ))}
            </div>

            {/* Action Buttons & Social Links */}
            <div className="hero-cta-group">
              <button
                className="btn btn-primary"
                onClick={handleGoToProjects}
                onMouseEnter={() => playSound.hover(soundEnabled)}
              >
                <span className="btn-cinematic-text">Explore Projects</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleGoToEducation}
                onMouseEnter={() => playSound.hover(soundEnabled)}
              >
                <span className="btn-cinematic-text">View Education</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </button>

              <a
                href="/assets/rahul_kumar_portfolio.pdf"
                target="_blank"
                download="Rahul_Kumar_Portfolio.pdf"
                className="btn btn-secondary"
                onMouseEnter={() => playSound.hover(soundEnabled)}
                onClick={() => playSound.click(soundEnabled)}
                title="Download Rahul Kumar's Complete Portfolio (PDF)"
              >
                <span className="btn-cinematic-text">Portfolio (PDF)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </a>

              <div className="hero-socials">
                <a
                  href="https://github.com/rahulkumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                  onMouseEnter={() => playSound.hover(soundEnabled)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>

                <a
                  href="https://linkedin.com/in/rahulkumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  onMouseEnter={() => playSound.hover(soundEnabled)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Prominent Education & Qualifications Card */}
          <div className="hero-capsule-col reveal active">
            <div className="hero-education-card">
              
              {/* Card Top Glass Accent */}
              <div className="dev-card-accent-line"></div>

              {/* Card Header */}
              <div className="hero-edu-card-header">
                <div className="hero-edu-icon-badge">🎓</div>
                <div>
                  <h3 className="hero-edu-card-title">Education & Academic Record</h3>
                  <p className="hero-edu-card-subtitle font-mono">Verified Qualifications Timeline</p>
                </div>
              </div>

              {/* Education Timeline Entries */}
              <div className="hero-edu-entries">
                
                {/* 1. B.Tech CSE @ LPU */}
                <div className="hero-edu-entry active-degree">
                  <div className="hero-edu-entry-dot"></div>
                  <div className="hero-edu-entry-content">
                    <div className="hero-edu-entry-header">
                      <h4 className="hero-edu-degree">B.Tech in Computer Science & Engineering</h4>
                      <span className="hero-edu-score-tag font-mono">8.2 CGPA</span>
                    </div>
                    <div className="hero-edu-school">Lovely Professional University (LPU), Punjab</div>
                    <div className="hero-edu-meta font-mono">2025 — 2029 • Full-Time Degree</div>
                    <div className="hero-edu-pills">
                      <span className="edu-tag font-mono">Python</span>
                      <span className="edu-tag font-mono">C/C++</span>
                      <span className="edu-tag font-mono">DSA</span>
                      <span className="edu-tag font-mono">Web Tech</span>
                    </div>
                  </div>
                </div>

                {/* 2. Class 12th Senior Secondary */}
                <div className="hero-edu-entry">
                  <div className="hero-edu-entry-dot"></div>
                  <div className="hero-edu-entry-content">
                    <div className="hero-edu-entry-header">
                      <h4 className="hero-edu-degree">Class 12th — Senior Secondary (Science)</h4>
                      <span className="hero-edu-score-tag score-blue font-mono">90% Merit</span>
                    </div>
                    <div className="hero-edu-school">R M College, Saharsa, Bihar</div>
                    <div className="hero-edu-meta font-mono">2022 — 2024 • Distinction (92% in Mathematics)</div>
                  </div>
                </div>

                {/* 3. Class 10th Secondary School */}
                <div className="hero-edu-entry">
                  <div className="hero-edu-entry-dot"></div>
                  <div className="hero-edu-entry-content">
                    <div className="hero-edu-entry-header">
                      <h4 className="hero-edu-degree">Class 10th — Secondary School</h4>
                      <span className="hero-edu-score-tag score-cyan font-mono">89.2% Score</span>
                    </div>
                    <div className="hero-edu-school">Kiran Public School, Madhepura, Bihar</div>
                    <div className="hero-edu-meta font-mono">2021 — 2022 • Science & Mathematics</div>
                  </div>
                </div>

              </div>

              {/* Card Footer Link */}
              <div className="hero-edu-card-footer">
                <button
                  className="hero-edu-explore-link font-mono"
                  onClick={handleGoToEducation}
                  onMouseEnter={() => playSound.hover(soundEnabled)}
                >
                  <span>Explore Academic Roadmap & Coursework</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Cinematic 3-Card Glass Stats Deck */}
        <div className="hero-stats-deck reveal active">
          
          <div className="stat-glass-card" onClick={handleGoToEducation} style={{ cursor: 'pointer' }}>
            <div className="stat-card-glow"></div>
            <div className="stat-card-header">
              <span className="stat-card-icon">🎓</span>
              <span className="stat-card-tag font-mono">ACADEMIC EXCELLENCE</span>
            </div>
            <div className="stat-card-body">
              <div className="stat-big-num font-mono">
                <span>8.2</span>
                <span className="stat-unit">/10</span>
              </div>
              <p className="stat-card-desc font-sans">
                <strong>CGPA at Lovely Professional University</strong> (B.Tech Computer Science & Engineering)
              </p>
            </div>
          </div>

          <div className="stat-glass-card" onClick={handleGoToEducation} style={{ cursor: 'pointer' }}>
            <div className="stat-card-glow"></div>
            <div className="stat-card-header">
              <span className="stat-card-icon">⭐</span>
              <span className="stat-card-tag font-mono">BOARD MERIT</span>
            </div>
            <div className="stat-card-body">
              <div className="stat-big-num font-mono">
                <span>90%</span>
                <span className="stat-unit">(92% Math)</span>
              </div>
              <p className="stat-card-desc font-sans">
                <strong>Class 12th Board Distinction</strong> with exemplary quantitative proficiency
              </p>
            </div>
          </div>

          <div className="stat-glass-card" onClick={handleGoToEducation} style={{ cursor: 'pointer' }}>
            <div className="stat-card-glow"></div>
            <div className="stat-card-header">
              <span className="stat-card-icon">🏆</span>
              <span className="stat-card-tag font-mono">VERIFIED CREDENTIALS</span>
            </div>
            <div className="stat-card-body">
              <div className="stat-big-num font-mono">
                <span>03+</span>
                <span className="stat-unit">CERTS</span>
              </div>
              <p className="stat-card-desc font-sans">
                <strong>Industry Certifications</strong> in Python, Automation Frameworks & Generative AI
              </p>
            </div>
          </div>

        </div>

        {/* Laser Scroll Cue */}
        <div className="hero-scroll-cue">
          <div className="scroll-pill">
            <span className="scroll-pill-dot"></span>
          </div>
          <span className="font-mono">SCROLL TO EXPLORE</span>
        </div>

      </div>
    </section>
  );
}
