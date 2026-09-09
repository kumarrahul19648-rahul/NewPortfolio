import React, { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';

export default function Header({
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  onOpenSearch
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // Scroll Progress Calculation
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
      }

      // Active Section Highlighting
      const sections = ['hero', 'about', 'education', 'projects', 'certifications', 'contact'];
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

  // Keyboard shortcut (Escape to close mobile menu)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Education', id: 'education' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (sectionId) => {
    playSound.click(soundEnabled);
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchClick = () => {
    playSound.click(soundEnabled);
    setMobileOpen(false);
    if (onOpenSearch) onOpenSearch();
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header" role="banner">
        {/* Luminous Scroll Progress Indicator */}
        <div 
          className="header-scroll-progress" 
          style={{ width: `${scrollProgress}%` }} 
          aria-hidden="true" 
        />

        <div className="container nav-container">
          
          {/* Brand Monogram & Name with Availability Badge */}
          <a
            href="#hero"
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            onMouseEnter={() => playSound.hover(soundEnabled)}
            aria-label="Rahul Kumar Portfolio Home"
          >
            <span className="brand-monogram">RK</span>
            <div className="brand-info">
              <span className="brand-name">Rahul Kumar</span>
              <span className="brand-status">
                <span className="status-dot"></span>
                <span className="status-text">Available for hire</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pill */}
          <nav className="nav-menu" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                onMouseEnter={() => playSound.hover(soundEnabled)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Nav Actions */}
          <div className="nav-actions">
            {/* Quick Search Spotlight Button */}
            <button
              className="nav-search-btn"
              onClick={handleSearchClick}
              aria-label="Search portfolio (Ctrl+K or ⌘K)"
              title="Search portfolio (Press ⌘K or /)"
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span className="nav-search-label">Search</span>
              <kbd className="nav-search-kbd font-mono">⌘K</kbd>
            </button>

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
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            {/* Portfolio PDF Download CTA */}
            <a
              href="/assets/rahul_kumar_portfolio.pdf"
              target="_blank"
              download="Rahul_Kumar_Portfolio.pdf"
              className="btn btn-secondary btn-sm header-resume-btn"
              onMouseEnter={() => playSound.hover(soundEnabled)}
              onClick={() => playSound.click(soundEnabled)}
              title="Download Rahul Kumar's Complete Portfolio (PDF)"
            >
              <span>Portfolio PDF</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              className={`mobile-nav-toggle ${mobileOpen ? 'is-active' : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
          {/* Mobile Search Button */}
          <button
            className="mobile-search-btn"
            onClick={handleSearchClick}
            aria-label="Search portfolio"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Search Portfolio (⌘K / Ctrl+K)</span>
          </button>

          <div className="mobile-nav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="/assets/rahul_kumar_portfolio.pdf"
            target="_blank"
            download="Rahul_Kumar_Portfolio.pdf"
            className="btn btn-primary btn-sm mobile-resume-btn"
          >
            <span>Download Portfolio (PDF)</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
        </div>
      </header>

      {/* Mobile Backdrop Overlay */}
      <div 
        className={`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
