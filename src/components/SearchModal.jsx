import React, { useState, useEffect, useRef, useMemo } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function SearchModal({
  isOpen,
  onClose,
  soundEnabled,
  onOpenCaseStudy,
  toggleTheme,
  toggleSound,
  theme
}) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Build searchable database from PORTFOLIO_DATA
  const searchIndex = useMemo(() => {
    const items = [];

    // 1. Projects
    PORTFOLIO_DATA.projects.forEach((proj) => {
      items.push({
        id: `project-${proj.id}`,
        category: 'projects',
        categoryLabel: 'Project',
        title: proj.title,
        subtitle: `${proj.categoryLabel} • ${proj.role}`,
        description: proj.description,
        tags: proj.tags || [],
        icon: 'project',
        data: proj,
        action: 'case-study',
        badge: proj.metric
      });
    });

    // 2. Certifications
    PORTFOLIO_DATA.certifications.forEach((cert) => {
      items.push({
        id: `cert-${cert.id}`,
        category: 'certifications',
        categoryLabel: 'Certificate',
        title: cert.title,
        subtitle: `${cert.issuer} • ${cert.date}`,
        description: cert.description,
        tags: cert.skills || [],
        icon: 'cert',
        data: cert,
        action: 'cert-section',
        badge: cert.badge
      });
    });

    // 3. Education
    PORTFOLIO_DATA.education.forEach((edu, idx) => {
      items.push({
        id: `edu-${idx}`,
        category: 'education',
        categoryLabel: 'Education',
        title: edu.degree,
        subtitle: `${edu.institution} (${edu.period})`,
        description: `${edu.score} • ${edu.description}`,
        tags: edu.tags || [],
        icon: 'edu',
        action: 'edu-section',
        badge: edu.score
      });
    });

    // 4. Skills
    const allSkills = Array.from(
      new Set([
        ...PORTFOLIO_DATA.skillsMarquee1,
        ...PORTFOLIO_DATA.skillsMarquee2,
        'Python',
        'C Programming',
        'C++',
        'JavaScript',
        'React.js',
        'Node.js',
        'Express',
        'SQLite',
        'Automation Testing',
        'Generative AI',
        'GPT-4',
        'Prompt Engineering',
        'Git & GitHub'
      ])
    );

    allSkills.forEach((skill, idx) => {
      items.push({
        id: `skill-${idx}`,
        category: 'skills',
        categoryLabel: 'Skill',
        title: skill,
        subtitle: 'Core Competency & Technical Stack',
        description: `Proficient skill applied across Rahul Kumar's software engineering and automation workflows.`,
        tags: [skill, 'Technical Skill'],
        icon: 'skill',
        action: 'skill-about',
        badge: 'Skill'
      });
    });

    // 5. Navigation & Actions
    items.push(
      {
        id: 'action-about',
        category: 'actions',
        categoryLabel: 'Navigation',
        title: 'About Rahul Kumar',
        subtitle: 'Biography, quick facts, and technical background',
        description: 'Undergraduate Computer Science engineer at Lovely Professional University.',
        tags: ['About', 'Bio', 'LPU', 'Undergraduate'],
        icon: 'nav',
        action: 'nav-about',
        badge: 'Section'
      },
      {
        id: 'action-projects',
        category: 'actions',
        categoryLabel: 'Navigation',
        title: 'Featured Projects Archive',
        subtitle: 'Automated testing harnesses, Python apps & React systems',
        description: 'Explore full-stack and automation software projects.',
        tags: ['Projects', 'Source Code', 'Demo'],
        icon: 'nav',
        action: 'nav-projects',
        badge: 'Section'
      },
      {
        id: 'action-education',
        category: 'actions',
        categoryLabel: 'Navigation',
        title: 'Education & Academic Record',
        subtitle: 'LPU B.Tech CSE (8.2 CGPA) & 12th Distinction (90%)',
        description: 'Academic milestones and coursework timeline.',
        tags: ['Education', 'Degree', 'CGPA', 'LPU'],
        icon: 'nav',
        action: 'nav-education',
        badge: 'Section'
      },
      {
        id: 'action-certs',
        category: 'actions',
        categoryLabel: 'Navigation',
        title: 'Industry Certifications',
        subtitle: 'Verified credentials from LinkedIn Learning & Infosys Springboard',
        description: 'Verified certificates in Generative AI, Python, and Programming.',
        tags: ['Certificates', 'Credentials', 'Badges'],
        icon: 'nav',
        action: 'nav-certifications',
        badge: 'Section'
      },
      {
        id: 'action-contact',
        category: 'actions',
        categoryLabel: 'Navigation',
        title: 'Contact & Hire Rahul Kumar',
        subtitle: 'Send direct message, email, or connect on LinkedIn',
        description: 'Email: krahul53314@gmail.com • Phone: +91 9546407370',
        tags: ['Contact', 'Email', 'Hire', 'Phone', 'Message'],
        icon: 'nav',
        action: 'nav-contact',
        badge: 'Connect'
      },
      {
        id: 'action-resume',
        category: 'actions',
        categoryLabel: 'Action',
        title: 'Download Resume (PDF)',
        subtitle: 'Official Software Developer resume of Rahul Kumar',
        description: 'Download the comprehensive curriculum vitae in PDF format.',
        tags: ['Resume', 'CV', 'PDF', 'Download', 'Hire'],
        icon: 'download',
        action: 'download-resume',
        badge: 'PDF'
      },
      {
        id: 'action-theme',
        category: 'actions',
        categoryLabel: 'Action',
        title: `Switch Theme to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`,
        subtitle: 'Toggle interface visual theme and glassmorphism styling',
        description: 'Switch between sleek dark mode and radiant light mode.',
        tags: ['Theme', 'Dark Mode', 'Light Mode', 'Colors'],
        icon: 'theme',
        action: 'toggle-theme',
        badge: 'Toggle'
      },
      {
        id: 'action-sound',
        category: 'actions',
        categoryLabel: 'Action',
        title: `Toggle Sound FX (${soundEnabled ? 'Currently ON' : 'Currently OFF'})`,
        subtitle: 'Enable or mute Web Audio synthesized spatial sound effects',
        description: 'Sound feedback for clicks, hovers, navigation, and modal actions.',
        tags: ['Sound', 'Audio', 'Mute', 'SFX'],
        icon: 'sound',
        action: 'toggle-sound',
        badge: 'Toggle'
      }
    );

    return items;
  }, [theme, soundEnabled]);

  // Filter items according to search query and category
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    let items = searchIndex;
    if (activeCategory !== 'all') {
      items = items.filter((item) => item.category === activeCategory);
    }

    if (!q) {
      return items.slice(0, 10);
    }

    return items
      .filter((item) => {
        const titleMatch = item.title.toLowerCase().includes(q);
        const subtitleMatch = item.subtitle.toLowerCase().includes(q);
        const descMatch = item.description.toLowerCase().includes(q);
        const tagMatch = item.tags.some((t) => t.toLowerCase().includes(q));
        const categoryMatch = item.categoryLabel.toLowerCase().includes(q);
        return titleMatch || subtitleMatch || descMatch || tagMatch || categoryMatch;
      })
      .slice(0, 15);
  }, [searchIndex, query, activeCategory]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  // Focus input when modal opens & handle ESC
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  // Keyboard navigation inside search modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredResults.length));
        playSound.hover(soundEnabled);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % Math.max(1, filteredResults.length));
        playSound.hover(soundEnabled);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelectResult(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex, soundEnabled, onClose]);

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector('.search-result-item.is-selected');
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const handleSelectResult = (item) => {
    playSound.click(soundEnabled);
    onClose();

    if (item.action === 'case-study' && item.data && onOpenCaseStudy) {
      onOpenCaseStudy(item.data);
    } else if (item.action === 'cert-section') {
      const el = document.getElementById('certifications');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'edu-section') {
      const el = document.getElementById('education');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'skill-about') {
      const el = document.getElementById('about');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action.startsWith('nav-')) {
      const section = item.action.replace('nav-', '');
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'download-resume') {
      const link = document.createElement('a');
      link.href = '/assets/rahul_kumar_resume.pdf';
      link.download = 'Rahul_Kumar_Resume.pdf';
      link.target = '_blank';
      link.click();
    } else if (item.action === 'toggle-theme') {
      toggleTheme();
    } else if (item.action === 'toggle-sound') {
      toggleSound();
    }
  };

  const categories = [
    { id: 'all', label: 'All Results' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certificates' },
    { id: 'education', label: 'Education' },
    { id: 'actions', label: 'Quick Links' }
  ];

  const renderIcon = (type) => {
    switch (type) {
      case 'project':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        );
      case 'cert':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="7"></circle>
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
          </svg>
        );
      case 'edu':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        );
      case 'skill':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
        );
      case 'download':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
        );
      case 'theme':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
          </svg>
        );
      case 'sound':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 14 14"></polyline>
          </svg>
        );
    }
  };

  return (
    <div
      className="search-modal-backdrop is-open"
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
      onClick={(e) => {
        if (e.target.classList.contains('search-modal-backdrop')) {
          playSound.click(soundEnabled);
          onClose();
        }
      }}
    >
      <div className="search-modal-container">
        
        {/* Search Input Bar */}
        <div className="search-input-wrapper">
          <div className="search-input-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>

          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search projects, skills, certificates, education, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search portfolio"
          />

          {query && (
            <button
              className="search-clear-btn"
              onClick={() => {
                setQuery('');
                if (inputRef.current) inputRef.current.focus();
              }}
              title="Clear search"
              aria-label="Clear query"
            >
              ✕
            </button>
          )}

          <div className="search-badge-esc font-mono" onClick={onClose}>
            ESC
          </div>
        </div>

        {/* Filter Categories Chips */}
        <div className="search-filter-chips">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`search-chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                playSound.click(soundEnabled);
                setActiveCategory(cat.id);
              }}
              onMouseEnter={() => playSound.hover(soundEnabled)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="search-results-list" ref={listRef}>
          {filteredResults.length > 0 ? (
            filteredResults.map((item, index) => (
              <div
                key={item.id}
                className={`search-result-item ${index === selectedIndex ? 'is-selected' : ''}`}
                onClick={() => handleSelectResult(item)}
                onMouseEnter={() => {
                  setSelectedIndex(index);
                  playSound.hover(soundEnabled);
                }}
              >
                <div className={`search-item-icon-box icon-${item.icon}`}>
                  {renderIcon(item.icon)}
                </div>

                <div className="search-item-info">
                  <div className="search-item-header">
                    <span className="search-item-title">{item.title}</span>
                    {item.badge && (
                      <span className="search-item-badge font-mono">{item.badge}</span>
                    )}
                  </div>
                  <p className="search-item-subtitle">{item.subtitle}</p>
                  <p className="search-item-desc">{item.description}</p>

                  {item.tags && item.tags.length > 0 && (
                    <div className="search-item-tags">
                      {item.tags.slice(0, 4).map((t, idx) => (
                        <span key={idx} className="search-tag-pill font-mono">{t}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="search-item-action-indicator">
                  <span className="search-enter-hint font-mono">↵ Jump</span>
                </div>
              </div>
            ))
          ) : (
            <div className="search-empty-state">
              <div className="search-empty-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
              </div>
              <h4>No matches found for "{query}"</h4>
              <p>Try searching for Python, Automation, React, Certifications, or LPU.</p>

              {/* Quick Suggestion Chips */}
              <div className="search-suggestions-chips">
                {['Python', 'React', 'Automation', 'GenAI', 'Certificates', 'Resume'].map((term) => (
                  <button
                    key={term}
                    className="suggestion-btn font-mono"
                    onClick={() => {
                      setQuery(term);
                      setActiveCategory('all');
                      if (inputRef.current) inputRef.current.focus();
                    }}
                  >
                    🔍 {term}
                  </button>
                ))}
              </div>

              {/* External Search Links */}
              {query.trim() && (
                <div className="search-external-links">
                  <span className="search-external-label font-mono">External Web Search:</span>
                  <div className="search-external-btn-group">
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent('Rahul Kumar Lovely Professional University ' + query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-xs"
                      onClick={() => playSound.click(soundEnabled)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                      </svg>
                      Search Google for "{query}"
                    </a>
                    <a
                      href={`https://github.com/rahulkumar?tab=repositories&q=${encodeURIComponent(query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-xs"
                      onClick={() => playSound.click(soundEnabled)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                      Search GitHub Repos for "{query}"
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Search Modal Footer */}
        <div className="search-modal-footer">
          <div className="search-shortcut-hints">
            <span className="search-hint font-mono">
              <kbd>↑</kbd> <kbd>↓</kbd> Navigate
            </span>
            <span className="search-hint font-mono">
              <kbd>↵</kbd> Select
            </span>
            <span className="search-hint font-mono">
              <kbd>ESC</kbd> Close
            </span>
          </div>
          <div className="search-footer-brand font-mono">
            Rahul Kumar // Portfolio Search
          </div>
        </div>

      </div>
    </div>
  );
}
