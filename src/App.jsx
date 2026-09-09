import React, { useState, useEffect, useCallback } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import AmbientCanvas from './components/AmbientCanvas';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import CaseStudyModal from './components/CaseStudyModal';
import SearchModal from './components/SearchModal';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { ApiService } from './utils/api';
import { playSound } from './utils/audio';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    // Theme setup from localStorage
    const savedTheme = localStorage.getItem('portfolio_theme_pref') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Sound setup
    const savedSound = localStorage.getItem('portfolio_sound_enabled') === 'true';
    setSoundEnabled(savedSound);

    // Record visit in database
    ApiService.recordVisit();
  }, []);

  // Global Keyboard Shortcuts (Ctrl+K, Cmd+K, or / to trigger Search)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      
      // Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        playSound.click(soundEnabled);
      }
      // Slash key when not inside an input
      else if (e.key === '/' && !isInput) {
        e.preventDefault();
        setIsSearchOpen(true);
        playSound.click(soundEnabled);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [soundEnabled]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio_theme_pref', nextTheme);
    playSound.click(soundEnabled);
  };

  const toggleSound = () => {
    const nextSound = !soundEnabled;
    setSoundEnabled(nextSound);
    localStorage.setItem('portfolio_sound_enabled', nextSound ? 'true' : 'false');
    if (nextSound) {
      playSound.success(true);
      showToast('Web Audio Sound FX Enabled', 'success');
    } else {
      showToast('Sound FX Muted', 'info');
    }
  };

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const handleScrollToProjects = () => {
    playSound.click(soundEnabled);
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToEducation = () => {
    playSound.click(soundEnabled);
    const el = document.getElementById('education');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Cinematic Entry Preloader */}
      <Preloader soundEnabled={soundEnabled} />

      {/* Custom Physics Magnetic Cursor */}
      <CustomCursor />

      {/* Ambient Canvas & Atmospheric Noise */}
      <AmbientCanvas />

      {/* Header */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Continuous Flow Content */}
      <main id="main-content">
        <Hero
          soundEnabled={soundEnabled}
          onScrollToProjects={handleScrollToProjects}
          onScrollToEducation={handleScrollToEducation}
        />
        <About />
        <Education />
        <Projects
          soundEnabled={soundEnabled}
          onOpenCaseStudy={(project) => setActiveCaseStudy(project)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
        <Certifications />
        <Contact
          soundEnabled={soundEnabled}
          onShowToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Deep-Dive Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        soundEnabled={soundEnabled}
        onClose={() => setActiveCaseStudy(null)}
      />

      {/* Spotlight Search & Command Palette Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        soundEnabled={soundEnabled}
        onOpenCaseStudy={(project) => setActiveCaseStudy(project)}
        toggleTheme={toggleTheme}
        toggleSound={toggleSound}
        theme={theme}
      />

      {/* Toast System */}
      <Toast toasts={toasts} />
    </>
  );
}
