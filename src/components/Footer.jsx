import React, { useState, useEffect } from 'react';

export default function Footer() {
  const [time, setTime] = useState('--:--:-- IST');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const str = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(now);
        setTime(`${str} IST`);
      } catch (e) {
        setTime(new Date().toLocaleTimeString());
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-content">
            
            <div className="footer-left">
              <a href="#hero" className="brand-logo" aria-label="Rahul Kumar Home">
                <span className="brand-monogram">RK</span>
                <span>Rahul Kumar</span>
              </a>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                B.TECH COMPUTER SCIENCE • LOVELY PROFESSIONAL UNIVERSITY
              </p>
            </div>

            <div className="footer-links">
              {['about', 'projects', 'education', 'certifications', 'contact'].map((s) => (
                <a key={s} href={`#${s}`} className="nav-link">
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              ))}
            </div>

            <div className="footer-meta font-mono">
              <span>
                <span className="status-dot" style={{ display: 'inline-block', marginRight: '6px' }}></span>
                <span>{time}</span>
              </span>
              <span>•</span>
              <span>&copy; {new Date().getFullYear()} Rahul Kumar</span>
            </div>

          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        className={`back-to-top-btn ${showTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top of page"
        title="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    </>
  );
}
