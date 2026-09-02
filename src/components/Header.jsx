import React, { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';

export default function Header({ theme, toggleTheme, soundEnabled, toggleSound }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      const sections = ['hero', 'about', 'projects', 'education', 'certifications', 'contact'];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const top = el.offsetTop - 120;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(s);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    playSound.click(soundEnabled);
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header">
      <div className="container nav-container">
        
        {/* Brand Monogram */}
        <a
          href="#hero"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          onMouseEnter={() => playSound.hover(soundEnabled)}
        >
          <span className="brand-monogram">RK</span>
          <span>Rahul Kumar</span>
        </a>

        {/* Desktop Nav */}
        <nav className="nav-menu" aria-label="Primary Navigation">
          {['about', 'projects', 'education', 'certifications', 'contact'].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className={`nav-link ${activeSection === s ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(s);
              }}
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          ))}
        </nav>

        {/* Nav Actions */}
        <div className="nav-actions">
          {/* Audio FX Toggle */}
          <button
            className={`sound-toggle-btn ${soundEnabled ? 'sound-on' : ''}`}
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
            title="Toggle Web Audio Sound Effects"
          >
            <div className="sound-bars">
              <span className="sound-bar"></span>
              <span className="sound-bar"></span>
              <span className="sound-bar"></span>
            </div>
            <span className="sound-toggle-text">
              {soundEnabled ? 'Audio: ON' : 'Audio: OFF'}
            </span>
          </button>

          {/* Theme Switcher */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title="Toggle theme"
            onMouseEnter={() => playSound.hover(soundEnabled)}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>

          {/* Resume PDF Download CTA */}
          <a
            href="/assets/rahul_kumar_resume.pdf"
            target="_blank"
            download="Rahul_Kumar_Resume.pdf"
            className="btn btn-secondary btn-sm"
            onMouseEnter={() => playSound.hover(soundEnabled)}
            onClick={() => playSound.click(soundEnabled)}
          >
            <span>Resume PDF</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>

          {/* Mobile Hamburger */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation drawer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav-drawer ${mobileOpen ? 'is-open' : ''}`}>
        {['about', 'projects', 'education', 'certifications', 'contact'].map((s) => (
          <a
            key={s}
            href={`#${s}`}
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(s);
            }}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </a>
        ))}
        <a
          href="/assets/rahul_kumar_resume.pdf"
          target="_blank"
          download="Rahul_Kumar_Resume.pdf"
          className="btn btn-primary"
          style={{ marginTop: 'var(--space-4)' }}
        >
          Download Resume (PDF)
        </a>
      </div>
    </header>
  );
}
