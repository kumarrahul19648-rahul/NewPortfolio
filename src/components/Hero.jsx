import React from 'react';
import { playSound } from '../utils/audio';

export default function Hero({ soundEnabled, onScrollToProjects }) {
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

  return (
    <section className="hero-section" id="hero">
      {/* Cinematic Giant Background Lettering Watermark */}
      <div className="hero-watermark font-hero" aria-hidden="true">
        KUMAR
      </div>

      <div className="container">
        
        {/* Top HUD Telemetry & Coordinates */}
        <div className="hero-meta-top reveal active">
          <div className="hero-hud-telemetry font-mono">
            <span className="hud-badge">[SYS_ACTIVE]</span>
            <span className="hero-coordinates">
              LAT: 31.2554° N • LNG: 75.7049° E // LPU PUNJAB
            </span>
          </div>

          <div className="availability-badge">
            <span className="status-dot"></span>
            <span className="font-mono">OPEN TO SOFTWARE DEV ROLES</span>
          </div>
        </div>

        {/* Cinematic Headline with Kinetic Letters */}
        <div className="hero-headline-wrap reveal active">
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

        {/* Cinematic Subtitle with Editorial Lettering */}
        <p className="hero-subtitle reveal active">
          <strong style={{ color: 'var(--text-heading)', fontWeight: 600 }}>Computer Science Undergraduate</strong> at Lovely Professional University (LPU), Punjab. Architecting intelligent software systems, automated test verification engines, and modern full-stack web applications with <span className="text-highlight">Python</span>, <span className="text-highlight">C/C++</span>, <span className="text-highlight">React 18</span>, and <span className="text-highlight">Node.js</span>.
        </p>

        {/* Dual CTAs & Socials */}
        <div className="hero-cta-group reveal active">
          <button
            className="btn btn-primary"
            onClick={() => {
              playSound.click(soundEnabled);
              if (onScrollToProjects) onScrollToProjects();
            }}
            onMouseEnter={() => playSound.hover(soundEnabled)}
          >
            <span className="btn-cinematic-text">Explore Projects</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </button>

          <a
            href="/assets/rahul_kumar_resume.pdf"
            target="_blank"
            download="Rahul_Kumar_Resume.pdf"
            className="btn btn-secondary"
            onMouseEnter={() => playSound.hover(soundEnabled)}
            onClick={() => playSound.click(soundEnabled)}
          >
            <span className="btn-cinematic-text">Download Resume</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
              title="GitHub"
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/rahulkumar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>

        {/* Cinematic Stats Ribbon */}
        <div className="hero-stats-ribbon reveal active">
          <div className="stat-item">
            <div className="stat-number font-mono">
              <span className="stat-glint">8.2</span>
              <span className="stat-unit font-mono">/10</span>
            </div>
            <span className="stat-label font-mono">CGPA • LPU B.TECH CSE</span>
          </div>

          <div className="stat-item">
            <div className="stat-number font-mono">
              <span className="stat-glint">90%</span>
              <span className="stat-unit font-mono">(92% Math)</span>
            </div>
            <span className="stat-label font-mono">CLASS 12TH DISTINCTION</span>
          </div>

          <div className="stat-item">
            <div className="stat-number font-mono">
              <span className="stat-glint">03+</span>
              <span className="stat-unit font-mono">VERIFIED</span>
            </div>
            <span className="stat-label font-mono">INDUSTRY CERTIFICATES</span>
          </div>
        </div>

        {/* Laser Scroll Cue */}
        <div className="hero-scroll-cue">
          <div className="scroll-pill">
            <span className="scroll-pill-dot"></span>
          </div>
          <span className="font-mono">SCROLL TO NAVIGATE</span>
        </div>

      </div>
    </section>
  );
}
