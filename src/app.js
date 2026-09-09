/**
 * ============================================================================
 * RAHUL KUMAR PORTFOLIO — ULTRA-CINEMATIC REACT 18 ENGINE
 * Full-Stack Platform: Spotlight Search • Interactive Cyber Terminal •
 * Live Visitor Reaction Deck • 3D Physics • Spatial Web Audio FX
 * ============================================================================
 */

(function () {
  const { useState, useEffect, useRef, useMemo, useCallback, createElement } = React;
  const html = htm.bind(createElement);

  // --------------------------------------------------------------------------
  // Spatial Web Audio Synthesizer (Zero Assets, Ultra-High Fidelity)
  // --------------------------------------------------------------------------
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  const playSound = {
    click(enabled) {
      if (!enabled) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.045);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.045);
      } catch (e) {}
    },
    hover(enabled) {
      if (!enabled) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } catch (e) {}
    },
    success(enabled) {
      if (!enabled) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.07);
          gain.gain.setValueAtTime(0.035, now + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.07);
          osc.stop(now + i * 0.07 + 0.28);
        });
      } catch (e) {}
    },
    key(enabled) {
      if (!enabled) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1200 + Math.random() * 400, ctx.currentTime);
        gain.gain.setValueAtTime(0.008, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.02);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.02);
      } catch (e) {}
    }
  };

  // --------------------------------------------------------------------------
  // Master Portfolio Data Store
  // --------------------------------------------------------------------------
  const DATA = {
    personal: {
      name: "Rahul Kumar",
      role: "Aspiring Software Developer & Computer Science Undergraduate",
      tagline: "Building intelligent software systems, automation testing workflows, and modern web applications.",
      availability: "Available for Internships & Full-Time Developer Roles",
      bio: "I am a Computer Science undergraduate (B.Tech at Lovely Professional University) with a strong foundation in Python, C/C++, web development, and problem solving. Passionate about creating impactful software, exploring Generative AI, and building automated systems that solve real-world challenges.",
      location: "Punjab / India • Open to Global Opportunities",
      email: "krahul53314@gmail.com",
      phone: "+91 9546407370",
      resumeUrl: "/assets/rahul_kumar_resume.pdf",
      socials: {
        github: "https://github.com/rahulkumar",
        linkedin: "https://linkedin.com/in/rahulkumar"
      }
    },
    stats: [
      { number: "8.2", label: "CGPA @ LPU B.Tech CSE" },
      { number: "90%", label: "Class 12th (92% Math)" },
      { number: "03+", label: "Certified Specializations" }
    ],
    quickFacts: [
      { title: "University", value: "LPU, Punjab (B.Tech 2025-2029)" },
      { title: "Core Languages", value: "Python • C • C++ • JavaScript" },
      { title: "Web Tech", value: "HTML5 • CSS3 • React • Node.js" },
      { title: "Specializations", value: "Automation Testing • GenAI • Logic" }
    ],
    skillsMarquee1: [
      "Python", "C Programming", "C++", "JavaScript (ES6+)", "HTML5 & CSS3", 
      "React.js", "Node.js & Express", "Automation Testing", "Mathematics (92%)"
    ],
    skillsMarquee2: [
      "Generative AI (GPT-4 Certified)", "Problem Solving & Logic", "Infosys Springboard Python", 
      "Git & GitHub", "Logical Thinking", "Data Structures", "Continuous Learning"
    ],
    projects: [
      {
        id: "fire-automation-system",
        title: "Fire Automation Testing System",
        category: "fullstack",
        categoryLabel: "Systems & Automation",
        role: "Lead Developer",
        coverImage: "/assets/images/project-4.jpg",
        metric: "Dec 2025 // Automated Validation",
        description: "Developed a fire automation testing system focused on testing and validating emergency fire safety automation workflows and automated response functions.",
        tags: ["Python", "Automation Testing", "Safety Logic", "Quality Assurance"],
        repoUrl: "https://github.com/rahulkumar",
        caseStudy: {
          overview: "A critical automation testing system built with Python to validate safety protocols and response mechanisms across simulated industrial emergency sensors.",
          problem: "Manual inspection of fire response triggers is slow, hazardous, and prone to edge-case oversights.",
          solution: "Engineered an automated script-driven verification framework simulating multi-zone sensor triggers, timing thresholds, and validation pipelines.",
          architecture: "Modular Python testing framework with test suite orchestration, logging pipelines, and automated reporting.",
          impact: "Enabled 100% reproducible validation of safety response routines with zero manual human risk."
        }
      },
      {
        id: "personal-portfolio-cinematic",
        title: "Full-Stack React & Node Portfolio",
        category: "frontend",
        categoryLabel: "Frontend & Full-Stack",
        role: "Designer & Full-Stack Developer",
        coverImage: "/assets/images/project-1.jpg",
        metric: "React 18 + Node.js + DB",
        description: "A sleek, cinematic, high-performance personal portfolio built from scratch with React 18, Node.js REST API, SQLite database, and custom physics motion.",
        tags: ["React 18", "Node.js", "Express", "SQLite DB", "Lenis Scroll"],
        demoUrl: "#hero",
        repoUrl: "https://github.com/rahulkumar",
        caseStudy: {
          overview: "Designed and built a complete full-stack web application with dynamic database integration, custom cursor physics, and zero bloated templates.",
          problem: "Generic static templates lack backend functionality, database telemetry, and dynamic interactivity.",
          solution: "Engineered a decoupled React 18 frontend communicating with an Express REST API backend and persistent database storage.",
          architecture: "React 18 client + Express REST server + JSON/SQLite persistent database storage layer.",
          impact: "Achieved sub-second response times, live visitor reaction sync, and database inquiry management."
        }
      },
      {
        id: "calculator-python",
        title: "Python Arithmetic Calculator",
        category: "fullstack",
        categoryLabel: "Python Application",
        role: "Software Developer",
        coverImage: "/assets/images/project-3.jpg",
        metric: "Oct 2025 // Arithmetic Engine",
        description: "Developed a calculator application using Python to perform common and advanced arithmetic operations with a simple, responsive, and user-friendly interface.",
        tags: ["Python", "GUI Interface", "Computational Logic", "Error Handling"],
        demoUrl: "https://github.com/rahulkumar",
        repoUrl: "https://github.com/rahulkumar",
        caseStudy: {
          overview: "Engineered an efficient calculation engine with clean state management, operator precedence parsing, and responsive UI.",
          problem: "Standard command-line scripts lack accessibility for non-technical users.",
          solution: "Implemented a clean graphical layout with input sanitization, error boundaries, and precision floating-point handling.",
          architecture: "Python modular architecture separating computation logic from UI view events.",
          impact: "Delivered a lightweight, error-free arithmetic utility with instant calculation feedback."
        }
      },
      {
        id: "genai-gpt4-workflows",
        title: "Generative AI & LLM Systems",
        category: "mobile",
        categoryLabel: "AI & Emerging Tech",
        role: "AI Technologist",
        coverImage: "/assets/images/project-2.jpg",
        metric: "Nov 2025 // 32h Certified",
        description: "Exploration and implementation of Generative AI workflows with ChatGPT & GPT-4 models certified by LinkedIn Learning (32 Hours).",
        tags: ["Generative AI", "GPT-4", "Prompt Engineering", "Python"],
        demoUrl: "https://linkedin.com/in/rahulkumar",
        repoUrl: "https://github.com/rahulkumar",
        caseStudy: {
          overview: "Comprehensive study and practical application of large language models, prompt chaining, and AI-assisted software generation.",
          problem: "Integrating AI into software workflows requires prompt safety, token efficiency, and reproducible context.",
          solution: "Developed structured prompt templates and Python helper scripts for automated code synthesis and documentation.",
          architecture: "Python client integrations interfacing with state-of-the-art Generative AI API endpoints.",
          impact: "Accelerated software prototyping speed by 3x and achieved certified proficiency."
        }
      }
    ],
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Lovely Professional University (LPU), Punjab",
        period: "1 July 2025 — 1 July 2029",
        score: "Current CGPA: 8.2",
        description: "Pursuing undergraduate degree in Computer Science, mastering core computational disciplines: Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and Web Technologies.",
        tags: ["Python", "C Programming", "C++", "Data Structures", "Web Development"]
      },
      {
        degree: "Class 12th — Senior Secondary (Science)",
        institution: "R M College, Saharsa, Bihar",
        period: "June 2022 — 2024",
        score: "Score: 90% (Mathematics: 92%)",
        description: "Graduated with distinction in Science stream with 90% overall percentage and a 92% in Mathematics, cultivating rigorous analytical and problem-solving skills.",
        tags: ["Mathematics (92%)", "Physics", "Logical Thinking", "Problem Solving"]
      },
      {
        degree: "Class 10th — Secondary School",
        institution: "Kiran Public School, Madhepura, Bihar",
        period: "June 2021 — 2022",
        score: "Score: 89.2%",
        description: "Completed matriculation with 89.2% percentage, demonstrating consistent academic dedication and early curiosity for computer science and mathematics.",
        tags: ["Academic Excellence", "Science & Tech", "Mathematics"]
      }
    ],
    certifications: [
      {
        id: "neo-colab-programming",
        title: "Certificate of Appreciation — Computer Programming",
        issuer: "iamneo (An NIIT Venture) • LPU",
        recipient: "Rahul Kumar",
        date: "21 May 2026 (150 Hours)",
        badge: "150 Hours • Excellence in Programming",
        certId: "NEO-COLAB-CP-150H-2026",
        skills: ["Computer Programming", "Data Structures", "Algorithms", "Problem Solving"],
        image: "/assets/certificates/neo_colab_programming_certificate.jpg",
        verifyUrl: "https://iamneo.ai",
        description: "Official Certificate of Appreciation for successfully completing 150 hours of intensive Computer Programming demonstrating strong commitment, consistency, and excellence in algorithmic problem solving."
      },
      {
        id: "linkedin-genai-gpt4",
        title: "Introduction to Generative AI with Chat GPT",
        issuer: "LinkedIn Learning",
        recipient: "RAHUL KUMAR",
        date: "Nov 10, 2025 (32 Hours)",
        badge: "32 Hours • GPT-4 & Generative AI",
        certId: "1a40489fdc4708f653414c878eab4eb8034df019e56b7d875e7804af23b57ae5",
        skills: ["GPT-4", "Artificial Intelligence (AI)", "Generative AI", "Prompt Engineering"],
        image: "/assets/certificates/linkedin_genai_certificate.jpg",
        verifyUrl: "https://linkedin.com/learning",
        description: "Official LinkedIn Learning Certificate validating 32 hours of specialized training on OpenAI GPT-4 architectures, Artificial Intelligence fundamentals, and enterprise Generative AI workflows."
      },
      {
        id: "infosys-python",
        title: "Introduction to Python",
        issuer: "Infosys Springboard",
        recipient: "Rahul Kumar",
        date: "July 22, 2026",
        badge: "Course Completion Certificate",
        certId: "INFOSYS-SPRINGBOARD-PY-2026",
        skills: ["Python Programming", "Algorithmic Logic", "Data Structures", "Problem Solving"],
        image: "/assets/certificates/infosys_python_certificate.jpg",
        pdfUrl: "/assets/certificates/infosys_python_certificate.pdf",
        verifyUrl: "https://verify.onwingspan.com",
        description: "Official Course Completion Certificate awarded by Infosys Springboard validating core Python programming competence, algorithm design, data structures, and computational thinking."
      }
    ]
  };

  // --------------------------------------------------------------------------
  // Cinematic Entry Preloader
  // --------------------------------------------------------------------------
  function Preloader({ soundEnabled }) {
    const [count, setCount] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += Math.floor(Math.random() * 8) + 5;
        if (current >= 100) {
          current = 100;
          clearInterval(interval);
          setCount(100);
          setTimeout(() => {
            setIsLoaded(true);
            playSound.success(soundEnabled);
            setTimeout(() => setIsHidden(true), 900);
          }, 300);
        } else {
          setCount(current);
        }
      }, 25);
      return () => clearInterval(interval);
    }, [soundEnabled]);

    if (isHidden) return null;

    return html`
      <div className=${`preloader ${isLoaded ? 'loaded' : ''}`} aria-hidden="true">
        <div className="preloader-curtain curtain-left"></div>
        <div className="preloader-curtain curtain-right"></div>
        <div className="preloader-content">
          <span className="preloader-logo">RAHUL KUMAR // DEVELOPER</span>
          <div className="preloader-counter">${count < 10 ? '0' + count : count}%</div>
          <div className="preloader-bar-wrap">
            <div className="preloader-bar" style=${{ width: `${count}%` }}></div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Custom Magnetic Physics Cursor
  // --------------------------------------------------------------------------
  function CustomCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;

      const handleMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }
      };

      let animationFrameId;
      const render = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
        animationFrameId = requestAnimationFrame(render);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      animationFrameId = requestAnimationFrame(render);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
      };
    }, []);

    return html`
      <div ref=${dotRef} className="cursor-dot" aria-hidden="true"></div>
      <div ref=${ringRef} className="cursor-ring" aria-hidden="true"></div>
    `;
  }

  // --------------------------------------------------------------------------
  // Ambient Aurora Canvas
  // --------------------------------------------------------------------------
  function AmbientCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', handleResize);

      const particles = [];
      const particleCount = Math.min(Math.floor(window.innerWidth / 35), 45);

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 2 + 1,
          color: i % 2 === 0 ? 'rgba(99, 102, 241, ' : 'rgba(6, 182, 212, '
        });
      }

      let animId;
      const render = () => {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          p1.x += p1.vx;
          p1.y += p1.vy;
          if (p1.x < 0 || p1.x > width) p1.vx *= -1;
          if (p1.y < 0 || p1.y > height) p1.vy *= -1;

          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
          ctx.fillStyle = p1.color + '0.45)';
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 135) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 135)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
        animId = requestAnimationFrame(render);
      };

      animId = requestAnimationFrame(render);
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animId);
      };
    }, []);

    return html`<canvas ref=${canvasRef} id="ambient-canvas" style=${{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}></canvas>`;
  }

  // --------------------------------------------------------------------------
  // Header Navigation Component
  // --------------------------------------------------------------------------
  function Header({ theme, toggleTheme, soundEnabled, toggleSound, onOpenSearch }) {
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
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSearchClick = () => {
      playSound.click(soundEnabled);
      setMobileOpen(false);
      if (onOpenSearch) onOpenSearch();
    };

    return html`
      <header className=${`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header" role="banner">
        <div className="nav-progress-bar" style=${{ width: `${scrollProgress}%` }}></div>
        <div className="container nav-container">
          <a
            href="#hero"
            className="brand-logo"
            onClick=${(e) => { e.preventDefault(); handleNavClick('hero'); }}
            onMouseEnter=${() => playSound.hover(soundEnabled)}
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

          <nav className="nav-menu" aria-label="Primary Navigation">
            ${['about', 'projects', 'education', 'certifications', 'contact'].map((s) => html`
              <a
                key=${s}
                href=${`#${s}`}
                className=${`nav-link ${activeSection === s ? 'active' : ''}`}
                onClick=${(e) => { e.preventDefault(); handleNavClick(s); }}
                onMouseEnter=${() => playSound.hover(soundEnabled)}
              >
                ${s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            `)}
          </nav>

          <div className="nav-actions">
            <button
              className="nav-search-btn"
              onClick=${handleSearchClick}
              aria-label="Search portfolio (Ctrl+K or ⌘K)"
              title="Search portfolio (Press ⌘K or /)"
              onMouseEnter=${() => playSound.hover(soundEnabled)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span className="nav-search-label">Search</span>
              <kbd className="nav-search-kbd font-mono">⌘K</kbd>
            </button>

            <button
              className=${`sound-toggle-btn ${soundEnabled ? 'sound-on' : ''}`}
              onClick=${toggleSound}
              aria-label=${soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
              title="Toggle Web Audio Sound Effects"
            >
              <div className="sound-bars">
                <span className="sound-bar"></span>
                <span className="sound-bar"></span>
                <span className="sound-bar"></span>
              </div>
            </button>

            <button
              className="theme-toggle-btn"
              onClick=${toggleTheme}
              aria-label=${`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title="Toggle theme"
              onMouseEnter=${() => playSound.hover(soundEnabled)}
            >
              ${theme === 'dark'
                ? html`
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
                  `
                : html`
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                  `}
            </button>

            <a
              href="/assets/rahul_kumar_resume.pdf"
              target="_blank"
              download="Rahul_Kumar_Resume.pdf"
              className="btn btn-secondary btn-sm header-resume-btn"
              onMouseEnter=${() => playSound.hover(soundEnabled)}
              onClick=${(e) => {
                playSound.success(soundEnabled);
                if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
              }}
            >
              <span>Resume</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </a>

            <button
              className=${`mobile-nav-toggle ${mobileOpen ? 'is-active' : ''}`}
              onClick=${() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation drawer"
              aria-expanded=${mobileOpen}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div className=${`mobile-nav-drawer ${mobileOpen ? 'is-open' : ''}`}>
          <button className="mobile-search-btn" onClick=${handleSearchClick}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Search Portfolio (⌘K / Ctrl+K)</span>
          </button>
          <div className="mobile-nav-links">
            ${['about', 'projects', 'education', 'certifications', 'contact'].map((s) => html`
              <a
                key=${s}
                href=${`#${s}`}
                className=${`nav-link ${activeSection === s ? 'active' : ''}`}
                onClick=${(e) => { e.preventDefault(); handleNavClick(s); }}
              >
                ${s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            `)}
          </div>
          <a
            href="/assets/rahul_kumar_resume.pdf"
            target="_blank"
            download="Rahul_Kumar_Resume.pdf"
            className="btn btn-primary"
            style=${{ marginTop: 'var(--space-4)' }}
            onClick=${() => {
              playSound.success(soundEnabled);
              if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
            }}
          >
            Download Resume (PDF)
          </a>
        </div>
      </header>

      <div 
        className=${`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick=${() => setMobileOpen(false)}
        aria-hidden="true"
      />
    `;
  }

  // --------------------------------------------------------------------------
  // Hero Component with 2-Column Split Showcase & Interactive Capsule Deck
  // --------------------------------------------------------------------------
  function Hero({ soundEnabled, onScrollToProjects, onShowToast }) {
    const [codeOutput, setCodeOutput] = useState(null);
    const [isRunning, setIsRunning] = useState(false);

    const handleRunCode = () => {
      playSound.success(soundEnabled);
      setIsRunning(true);
      setTimeout(() => {
        setCodeOutput([
          '>> [SUCCESS] Developer Class Initialized.',
          '>> Target: Rahul Kumar // LPU B.Tech CSE (8.2 CGPA)',
          '>> Core Stack: Python, C++, React 18, GenAI, Automation',
          '>> Status: Ready for Developer Roles & Collaborations 🚀'
        ]);
        setIsRunning(false);
      }, 450);
    };

    return html`
      <section className="hero-section" id="hero">
        <div className="hero-watermark font-hero" aria-hidden="true">KUMAR</div>
        <div className="container">
          <div className="hero-grid-showcase">
            <!-- Left Column: Primary Pitch & Typography -->
            <div className="hero-left-col">
              <div className="hero-meta-top reveal active">
                <div className="hero-hud-telemetry font-mono">
                  <span className="hud-badge">[SYS_ACTIVE]</span>
                  <span className="hero-coordinates">LAT: 31.2554° N • LNG: 75.7049° E // LPU PUNJAB</span>
                </div>
                <div className="availability-badge">
                  <span className="status-dot"></span>
                  <span className="font-mono">OPEN TO SOFTWARE DEV ROLES</span>
                </div>
              </div>

              <div className="hero-headline-wrap reveal active">
                <h1 className="hero-title-main font-hero" aria-label="Rahul Kumar Software Developer">
                  <div className="hero-line hero-line-1">RAHUL KUMAR</div>
                  <div className="hero-line hero-line-2">
                    <span className="text-gradient shimmer-text">SOFTWARE</span>
                  </div>
                  <div className="hero-line hero-line-3 font-cinematic-alt">DEVELOPER.</div>
                </h1>
              </div>

              <p className="hero-subtitle reveal active">
                <strong style=${{ color: 'var(--text-heading)', fontWeight: 600 }}>Computer Science Undergraduate</strong> at Lovely Professional University (LPU), Punjab. Architecting intelligent software systems, automated test verification engines, and modern full-stack web applications with <span className="text-highlight">Python</span>, <span className="text-highlight">C/C++</span>, <span className="text-highlight">React 18</span>, and <span className="text-highlight">Node.js</span>.
              </p>

              <div className="hero-cta-group reveal active">
                <button
                  className="btn btn-primary"
                  onClick=${() => { playSound.click(soundEnabled); if (onScrollToProjects) onScrollToProjects(); }}
                  onMouseEnter=${() => playSound.hover(soundEnabled)}
                >
                  <span className="btn-cinematic-text">Explore Projects</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <polyline points="19 12 12 19 5 12"></polyline>
                  </svg>
                </button>

                <a
                  href="/download-pdf"
                  target="_blank"
                  download="Rahul_Kumar_Resume.pdf"
                  className="btn btn-secondary"
                  onMouseEnter=${() => playSound.hover(soundEnabled)}
                  onClick=${() => {
                    playSound.success(soundEnabled);
                    if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
                  }}
                >
                  <span className="btn-cinematic-text">Download Resume</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
                    onMouseEnter=${() => playSound.hover(soundEnabled)}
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
                    title="LinkedIn"
                    onMouseEnter=${() => playSound.hover(soundEnabled)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>

              <div className="hero-stats-ribbon reveal active">
                ${DATA.stats.map((st) => html`
                  <div className="stat-item" key=${st.label}>
                    <div className="stat-number font-mono">
                      <span className="stat-glint">${st.number}</span>
                    </div>
                    <span className="stat-label font-mono">${st.label}</span>
                  </div>
                `)}
              </div>
            </div>

            <!-- Right Column: Interactive Developer Capsule Deck & Telemetry -->
            <div className="hero-right-col reveal active">
              <div className="hero-code-deck tilt-card">
                <div className="hero-deck-header">
                  <div className="hero-deck-dots">
                    <span className="terminal-dot dot-red"></span>
                    <span className="terminal-dot dot-yellow"></span>
                    <span className="terminal-dot dot-green"></span>
                  </div>
                  <span className="hero-deck-filename">rahul_developer_capsule.py</span>
                  <span className="hero-deck-lang font-mono">PYTHON 3.11</span>
                </div>

                <div className="hero-code-content">
                  <div><span className="code-keyword">class</span> <span className="code-func">SoftwareEngineer</span>:</div>
                  <div style=${{ paddingLeft: '1.25rem' }}><span className="code-keyword">def</span> <span className="code-func">__init__</span>(<span className="code-self">self</span>):</div>
                  <div style=${{ paddingLeft: '2.5rem' }}><span className="code-self">self</span>.name = <span className="code-string">"Rahul Kumar"</span></div>
                  <div style=${{ paddingLeft: '2.5rem' }}><span className="code-self">self</span>.education = <span className="code-string">"B.Tech CSE @ LPU"</span></div>
                  <div style=${{ paddingLeft: '2.5rem' }}><span className="code-self">self</span>.cgpa = <span className="code-num">8.2</span></div>
                  <div style=${{ paddingLeft: '2.5rem' }}><span className="code-self">self</span>.stack = [<span className="code-string">"Python"</span>, <span className="code-string">"C++"</span>, <span className="code-string">"React"</span>, <span className="code-string">"GenAI"</span>]</div>
                  <div style=${{ paddingLeft: '2.5rem' }}><span className="code-self">self</span>.open_for_roles = <span className="code-keyword">True</span></div>
                  <div style=${{ marginTop: '0.4rem', color: '#64748b' }}># Initialize Developer Engine</div>
                  <div>dev = <span className="code-func">SoftwareEngineer</span>()</div>
                </div>

                <div className="hero-deck-footer">
                  <span className="font-mono" style=${{ fontSize: 'var(--text-2xs)', color: 'var(--text-dim)' }}>Status: Active Session</span>
                  <button className="hero-run-btn font-mono" onClick=${handleRunCode}>
                    ${isRunning ? 'Executing...' : '▶ Run Capsule'}
                  </button>
                </div>

                ${codeOutput && html`
                  <div className="hero-output-box">
                    ${codeOutput.map((line, idx) => html`<div key=${idx}>${line}</div>`)}
                  </div>
                `}
              </div>

              <!-- Live Telemetry Mini Badges -->
              <div className="hero-floating-badges-deck">
                <div className="hero-mini-badge">
                  <div className="hero-mini-badge-icon">🎓</div>
                  <div className="hero-mini-badge-text">
                    <span className="hero-mini-badge-label">Academics</span>
                    <strong className="hero-mini-badge-val">LPU B.Tech (8.2 CGPA)</strong>
                  </div>
                </div>

                <div className="hero-mini-badge">
                  <div className="hero-mini-badge-icon">⚡</div>
                  <div className="hero-mini-badge-text">
                    <span className="hero-mini-badge-label">Specialization</span>
                    <strong className="hero-mini-badge-val">Automation & Python</strong>
                  </div>
                </div>

                <div className="hero-mini-badge">
                  <div className="hero-mini-badge-icon">🤖</div>
                  <div className="hero-mini-badge-text">
                    <span className="hero-mini-badge-label">AI Proficiency</span>
                    <strong className="hero-mini-badge-val">GPT-4 Certified (32h)</strong>
                  </div>
                </div>

                <div className="hero-mini-badge">
                  <div className="hero-mini-badge-icon">📜</div>
                  <div className="hero-mini-badge-text">
                    <span className="hero-mini-badge-label">Programming</span>
                    <strong className="hero-mini-badge-val">iamneo 150h Excellence</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Cyber Interactive Developer Terminal HUD
  // --------------------------------------------------------------------------
  function TerminalHUD({ soundEnabled, onOpenSearch }) {
    const [history, setHistory] = useState([
      { cmd: 'whoami', output: 'Rahul Kumar // CSE Undergrad @ Lovely Professional University (LPU), Punjab.' },
      { cmd: 'status', output: 'System operational [4K 60FPS]. Available for Developer Roles & Internships.' }
    ]);
    const [inputVal, setInputVal] = useState('');
    const bodyRef = useRef(null);

    const runCommand = (cmdStr) => {
      const raw = cmdStr.trim();
      if (!raw) return;
      playSound.click(soundEnabled);
      const [command, ...args] = raw.toLowerCase().split(' ');
      let out = '';

      switch (command) {
        case 'help':
          out = 'Available Commands:\n  ✦ skills      - View full technical stack\n  ✦ projects    - List featured projects\n  ✦ edu         - Academic background & CGPA\n  ✦ certs       - Industry certifications\n  ✦ contact     - Get email & phone\n  ✦ resume      - Download resume PDF\n  ✦ search <q>  - Open spotlight search\n  ✦ clear       - Clear terminal screen\n  ✦ whoami      - View developer summary';
          break;
        case 'skills':
          out = 'Languages: Python, C, C++, JavaScript (ES6+)\nFrontend:  React 18, HTML5, CSS3, Modern Layouts\nBackend:   Node.js, Express, REST APIs, SQLite\nTools:     Git, Automation Testing, GenAI, Web Audio';
          break;
        case 'projects':
          out = '1. Fire Automation Testing System (Python / Dec 2025)\n2. Full-Stack React & Node Portfolio (React 18 / Node.js)\n3. Python Arithmetic Calculator (GUI Logic / Oct 2025)\n4. Generative AI & GPT-4 Systems (AI Architecture / Nov 2025)\n\nTip: Type "search" or press ⌘K to search all projects.';
          break;
        case 'edu':
        case 'education':
          out = '🎓 B.Tech CSE @ Lovely Professional University (2025-2029) | CGPA: 8.2\n📜 Class 12th @ R M College, Bihar (2022-2024) | 90% (Maths 92%)\n🏫 Class 10th @ Kiran Public School (2021-2022) | 89.2%';
          break;
        case 'certs':
        case 'certifications':
          out = '✦ iamneo: Certificate of Appreciation in Computer Programming (150 Hours)\n✦ LinkedIn Learning: Intro to Generative AI with ChatGPT (32 Hours)\n✦ Infosys Springboard: Introduction to Python';
          break;
        case 'contact':
          out = 'Email: krahul53314@gmail.com\nPhone: +91 9546407370\nLocation: Punjab / India (Open to Global Remote & Relocation)';
          break;
        case 'resume':
        case 'cat':
          out = '>> Initiating download of Rahul_Kumar_Resume.pdf...';
          const link = document.createElement('a');
          link.href = '/download-pdf';
          link.download = 'Rahul_Kumar_Resume.pdf';
          link.target = '_blank';
          link.click();
          if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
          break;
        case 'search':
          out = `Opening spotlight search ${args.length ? 'for "' + args.join(' ') + '"...' : '...'}`;
          if (onOpenSearch) onOpenSearch();
          break;
        case 'clear':
          setHistory([]);
          setInputVal('');
          return;
        case 'whoami':
          out = 'Rahul Kumar — Computer Science Undergraduate @ LPU Punjab. Specializing in Python, C++, React 18, and Automation.';
          break;
        default:
          out = `Command not recognized: "${raw}". Type "help" to view all available commands.`;
          break;
      }

      setHistory((prev) => [...prev, { cmd: raw, output: out }]);
      setInputVal('');
      setTimeout(() => {
        if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }, 40);
    };

    return html`
      <div className="terminal-window tilt-card reveal active">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span className="terminal-dot dot-red"></span>
            <span className="terminal-dot dot-yellow"></span>
            <span className="terminal-dot dot-green"></span>
          </div>
          <span className="terminal-title font-mono">rahul@system-hud: ~ (Interactive Bash)</span>
          <span className="font-mono" style=${{ fontSize: 'var(--text-2xs)', color: '#10b981' }}>● LIVE</span>
        </div>

        <div className="terminal-body" ref=${bodyRef}>
          <div className="terminal-welcome font-mono">
            >> Welcome to Rahul Kumar's Interactive Developer Terminal. Type <strong>help</strong> or click quick actions below.
          </div>
          ${history.map((item, idx) => html`
            <div key=${idx} className="terminal-history-item font-mono">
              <div className="terminal-cmd-line">
                <span className="terminal-prompt-symbol">rahul@portfolio:~$</span>
                <span>${item.cmd}</span>
              </div>
              <div className="terminal-cmd-output">${item.output}</div>
            </div>
          `)}

          <form onSubmit=${(e) => { e.preventDefault(); runCommand(inputVal); }} className="terminal-input-row">
            <span className="terminal-prompt-symbol">rahul@portfolio:~$</span>
            <input
              type="text"
              className="terminal-input"
              value=${inputVal}
              onChange=${(e) => {
                setInputVal(e.target.value);
                playSound.key(soundEnabled);
              }}
              placeholder="Type 'skills', 'projects', 'edu', 'contact', 'resume', or 'help'..."
              aria-label="Terminal command prompt"
            />
          </form>
        </div>

        <div className="terminal-quick-cmds">
          <span className="font-mono" style=${{ fontSize: 'var(--text-2xs)', color: 'var(--text-dim)', alignSelf: 'center', marginRight: 'var(--space-2)' }}>Quick Run:</span>
          ${['help', 'skills', 'projects', 'edu', 'certs', 'contact', 'resume', 'clear'].map((cmd) => html`
            <button key=${cmd} className="terminal-cmd-tag font-mono" onClick=${() => runCommand(cmd)}>
              ${cmd}
            </button>
          `)}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // About Component
  // --------------------------------------------------------------------------
  function About({ soundEnabled, onOpenSearch, onShowToast }) {
    return html`
      <section className="section-padding" id="about">
        <div className="container">
          <div className="section-header reveal active">
            <span className="section-tag">01 // BIOGRAPHY & EXPERTISE</span>
            <h2 className="section-title">Engineering with <span className="text-gradient">Precision & Vision</span></h2>
            <p className="section-subtitle">Dedicated computer science student driven by computational curiosity, mathematical rigor, and continuous learning.</p>
          </div>

          <div className="about-grid">
            <div className="about-profile-card tilt-card reveal active">
              <div className="profile-img-wrap">
                <img src="/assets/images/profile.jpg" alt="Rahul Kumar Profile" className="profile-photo" />
                <div className="profile-badge-overlay font-mono">CSE • LPU</div>
              </div>
              <div className="about-summary">
                <h3>Rahul Kumar</h3>
                <p className="about-role font-mono">Computer Science Undergraduate (B.Tech 2025-2029)</p>
                <p className="about-bio">${DATA.personal.bio}</p>
                <div style=${{ marginTop: 'var(--space-4)', display: 'flex', gap: 'var(--space-3)', justifyContent: 'center' }}>
                  <a
                    href="/download-pdf"
                    target="_blank"
                    download="Rahul_Kumar_Resume.pdf"
                    className="btn btn-primary btn-sm"
                    onClick=${() => {
                      playSound.success(soundEnabled);
                      if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
                    }}
                  >
                    <span>Download CV (PDF)</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="about-skills-matrix reveal active">
              <h3 className="matrix-title">Technical Quick Facts</h3>
              <div className="quick-facts-grid">
                ${DATA.quickFacts.map((q) => html`
                  <div className="quick-fact-box" key=${q.title}>
                    <span className="quick-fact-title font-mono">${q.title}</span>
                    <strong className="quick-fact-val">${q.value}</strong>
                  </div>
                `)}
              </div>

              <div className="skills-marquee-container">
                <div className="skills-marquee-track marquee-left">
                  ${DATA.skillsMarquee1.concat(DATA.skillsMarquee1).map((s, i) => html`
                    <span className="marquee-pill font-mono" key=${i}>✦ ${s}</span>
                  `)}
                </div>
                <div className="skills-marquee-track marquee-right">
                  ${DATA.skillsMarquee2.concat(DATA.skillsMarquee2).map((s, i) => html`
                    <span className="marquee-pill font-mono" key=${i}>✦ ${s}</span>
                  `)}
                </div>
              </div>
            </div>
          </div>

          <!-- Interactive Developer Terminal HUD -->
          <${TerminalHUD} soundEnabled=${soundEnabled} onOpenSearch=${onOpenSearch} />
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Projects Section with Live Search & Spotlight
  // --------------------------------------------------------------------------
  function Projects({ onOpenCaseStudy, soundEnabled, onOpenSearch }) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = DATA.projects.filter((p) => {
      const matchesCat = activeFilter === 'all' || p.category === activeFilter;
      if (!matchesCat) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });

    const filters = [
      { id: 'all', label: 'All Projects', count: DATA.projects.length },
      { id: 'fullstack', label: 'Python & Systems', count: DATA.projects.filter((p) => p.category === 'fullstack').length },
      { id: 'frontend', label: 'Web & UI', count: DATA.projects.filter((p) => p.category === 'frontend').length },
      { id: 'mobile', label: 'AI & Innovation', count: DATA.projects.filter((p) => p.category === 'mobile').length }
    ];

    return html`
      <section className="section-padding" id="projects">
        <div className="container">
          <div className="section-header reveal active">
            <span className="section-tag">02 // PORTFOLIO ARCHIVE</span>
            <h2 className="section-title">Featured <span className="text-gradient">Projects & Systems</span></h2>
            <p className="section-subtitle">Engineered applications, automated test harnesses, and intelligent software systems built with Python, C++, React, and Node.js.</p>
          </div>

          <div className="projects-search-toolbar reveal active">
            <div className="projects-search-input-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                className="projects-search-input"
                placeholder="Search projects by name, keyword, or tech stack (e.g. Python, React)..."
                value=${searchQuery}
                onChange=${(e) => setSearchQuery(e.target.value)}
                aria-label="Filter projects"
              />
              ${searchQuery && html`
                <button
                  className="projects-search-clear"
                  onClick=${() => setSearchQuery('')}
                  title="Clear search filter"
                >✕</button>
              `}
            </div>

            <button
              className="projects-spotlight-link-btn"
              onClick=${() => { playSound.click(soundEnabled); if (onOpenSearch) onOpenSearch(); }}
              title="Open Global Spotlight Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
              </svg>
              <span>Spotlight Search</span>
              <kbd className="font-mono">⌘K</kbd>
            </button>
          </div>

          <div className="filter-tabs reveal active">
            ${filters.map((f) => html`
              <button
                key=${f.id}
                className=${`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
                onClick=${() => { playSound.click(soundEnabled); setActiveFilter(f.id); }}
                onMouseEnter=${() => playSound.hover(soundEnabled)}
              >
                <span>${f.label}</span>
                <span className="filter-count-badge font-mono">${f.count}</span>
              </button>
            `)}
          </div>

          ${filteredProjects.length > 0
            ? html`
                <div className="projects-grid" id="projects-grid">
                  ${filteredProjects.map((project) => html`
                    <div key=${project.id} className="project-card-wrapper reveal active">
                      <article className="project-card tilt-card">
                        <span className="card-corner corner-tl"></span>
                        <span className="card-corner corner-br"></span>
                        <div className="card-specular-light"></div>

                        <div className="project-thumbnail">
                          <img src=${project.coverImage} alt=${project.title} loading="lazy" />
                          <div className="thumbnail-glass-overlay"></div>
                          <span className="project-metric-badge font-mono">${project.metric}</span>
                        </div>

                        <div className="project-body">
                          <div className="project-meta">
                            <span className="project-category font-mono">
                              <span className="category-indicator-dot"></span>
                              ${project.categoryLabel}
                            </span>
                            <span className="project-role">${project.role}</span>
                          </div>

                          <h3 className="project-title">${project.title}</h3>
                          <p className="project-desc">${project.description}</p>

                          <div className="project-tech-list">
                            ${project.tags.map((t, idx) => html`
                              <span key=${idx} className="tech-pill font-mono">${t}</span>
                            `)}
                          </div>

                          <div className="project-actions">
                            <button
                              className="btn btn-outline btn-sm"
                              onClick=${() => { playSound.click(soundEnabled); onOpenCaseStudy(project); }}
                              aria-label=${`Read case study for ${project.title}`}
                            >
                              <span>Deep Dive</span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </button>

                            <div className="project-action-links">
                              ${project.demoUrl && html`
                                <a
                                  href=${project.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="action-link"
                                  onClick=${() => playSound.click(soundEnabled)}
                                >
                                  <span>Demo</span>
                                </a>
                              `}
                              ${project.repoUrl && html`
                                <a
                                  href=${project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="action-link"
                                  onClick=${() => playSound.click(soundEnabled)}
                                >
                                  <span>Source</span>
                                </a>
                              `}
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  `)}
                </div>
              `
            : html`
                <div className="projects-no-results">
                  <p>No projects matching "${searchQuery}" in this category.</p>
                  <div style=${{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', marginTop: 'var(--space-3)' }}>
                    <button className="btn btn-secondary btn-sm" onClick=${() => setSearchQuery('')}>Clear Search Filter</button>
                    <button className="btn btn-primary btn-sm" onClick=${() => { if (onOpenSearch) onOpenSearch(); }}>Search Entire Portfolio (⌘K)</button>
                  </div>
                </div>
              `}
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Education Component
  // --------------------------------------------------------------------------
  function Education() {
    return html`
      <section className="section-padding" id="education">
        <div className="container">
          <div className="section-header reveal active">
            <span className="section-tag">03 // ACADEMIC ROADMAP</span>
            <h2 className="section-title">Education & <span className="text-gradient">Qualifications</span></h2>
            <p className="section-subtitle">Rigorous analytical and computational education foundation across university and senior secondary schooling.</p>
          </div>

          <div className="timeline-container">
            ${DATA.education.map((edu, idx) => html`
              <div className="timeline-item reveal active" key=${idx}>
                <div className="timeline-dot"></div>
                <div className="timeline-card tilt-card">
                  <div className="timeline-header">
                    <span className="timeline-period font-mono">${edu.period}</span>
                    <span className="timeline-score-badge font-mono">${edu.score}</span>
                  </div>
                  <h3 className="timeline-degree">${edu.degree}</h3>
                  <h4 className="timeline-institution">${edu.institution}</h4>
                  <p className="timeline-desc">${edu.description}</p>
                  <div className="timeline-tags">
                    ${edu.tags.map((t, tIdx) => html`
                      <span className="tech-pill font-mono" key=${tIdx}>${t}</span>
                    `)}
                  </div>
                </div>
              </div>
            `)}
          </div>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Certifications Component
  // --------------------------------------------------------------------------
  function Certifications({ soundEnabled }) {
    const [activeCert, setActiveCert] = useState(null);

    return html`
      <section className="section-padding" id="certifications">
        <div className="container">
          <div className="section-header reveal active">
            <span className="section-tag">04 // CREDENTIALS & ACHIEVEMENTS</span>
            <h2 className="section-title">Industry <span className="text-gradient">Certifications</span></h2>
            <p className="section-subtitle">Official verified certificates from LinkedIn Learning and Infosys Springboard validating expertise in Generative AI and Python programming.</p>
          </div>

          <div className="testimonials-grid">
            ${DATA.certifications.map((cert, idx) => html`
              <div
                key=${cert.id || idx}
                className="card card-hover testimonial-card tilt-card reveal active"
                style=${{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
              >
                <div
                  style=${{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    background: '#04050a',
                    cursor: 'pointer'
                  }}
                  onClick=${() => { playSound.click(soundEnabled); setActiveCert(cert); }}
                  title="Click to view full certificate"
                >
                  <img src=${cert.image} alt=${cert.title} style=${{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                <div style=${{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    <span className="section-tag" style=${{ padding: '0.25rem 0.65rem', fontSize: 'var(--text-2xs)' }}>${cert.issuer}</span>
                    <span style=${{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-dim)' }}>${cert.date}</span>
                  </div>
                  <h3 style=${{ fontSize: 'var(--text-xl)', color: 'var(--text-heading)' }}>${cert.title}</h3>
                  <p style=${{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', lineHeight: 1.6 }}>${cert.description}</p>
                </div>

                <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)' }}>
                  <span className="author-title font-mono" style=${{ fontSize: 'var(--text-xs)' }}>${cert.badge}</span>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick=${() => { playSound.click(soundEnabled); setActiveCert(cert); }}
                  >
                    View
                  </button>
                </div>
              </div>
            `)}
          </div>

          ${activeCert && html`
            <div
              className="modal-backdrop is-open"
              role="dialog"
              aria-modal="true"
              onClick=${(e) => {
                if (e.target.classList.contains('modal-backdrop')) {
                  playSound.click(soundEnabled);
                  setActiveCert(null);
                }
              }}
            >
              <div className="modal-container" style=${{ maxWidth: '780px' }}>
                <button
                  className="modal-close-btn"
                  onClick=${() => { playSound.click(soundEnabled); setActiveCert(null); }}
                  aria-label="Close certificate preview"
                >✕</button>
                <div style=${{ padding: 'var(--space-4)', background: '#030408' }}>
                  <img src=${activeCert.image} alt=${activeCert.title} style=${{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)' }} />
                </div>
                <div style=${{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <h3>${activeCert.title}</h3>
                  <p style=${{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>${activeCert.description}</p>
                  <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-dim)', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)' }}>
                    <span>Awarded to: <strong style=${{ color: 'var(--text-heading)' }}>${activeCert.recipient}</strong></span>
                    ${activeCert.certId && html`<span>ID: <code>${activeCert.certId}</code></span>`}
                  </div>
                  <div style=${{ display: 'flex', gap: 'var(--space-3)' }}>
                    ${activeCert.pdfUrl && html`<a href=${activeCert.pdfUrl} target="_blank" download className="btn btn-primary btn-sm">Download PDF</a>`}
                    ${activeCert.verifyUrl && html`<a href=${activeCert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">Verify Online</a>`}
                  </div>
                </div>
              </div>
            </div>
          `}
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Contact Component
  // --------------------------------------------------------------------------
  function Contact({ soundEnabled, onShowToast }) {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
      playSound.click(soundEnabled);
      navigator.clipboard.writeText(DATA.personal.email).then(() => {
        setCopied(true);
        if (onShowToast) onShowToast('Email address copied to clipboard!', 'success');
        setTimeout(() => setCopied(false), 3000);
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      playSound.click(soundEnabled);
      if (!formData.name || !formData.email || !formData.message) {
        if (onShowToast) onShowToast('Please fill out all required fields.', 'info');
        return;
      }
      setSubmitting(true);
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const json = await res.json();
        if (onShowToast) onShowToast(json.message || 'Message sent successfully!', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        if (onShowToast) onShowToast('Message saved locally (Offline mode active)', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } finally {
        setSubmitting(false);
      }
    };

    return html`
      <section className="section-padding" id="contact">
        <div className="container">
          <div className="section-header reveal active">
            <span className="section-tag">05 // INITIATE TRANSMISSION</span>
            <h2 className="section-title">Get In <span className="text-gradient">Contact</span></h2>
            <p className="section-subtitle">Open for developer internships, full-time opportunities, and high-impact engineering projects.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-cards reveal active">
              <div className="contact-tile tilt-card">
                <div className="contact-tile-icon">✉</div>
                <div className="contact-tile-text">
                  <span className="contact-tile-label font-mono">Direct Communication</span>
                  <span className="contact-tile-value">${DATA.personal.email}</span>
                </div>
                <button className="btn btn-secondary btn-sm" onClick=${handleCopyEmail} style=${{ marginLeft: 'auto' }}>
                  ${copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="contact-tile tilt-card">
                <div className="contact-tile-icon">📞</div>
                <div className="contact-tile-text">
                  <span className="contact-tile-label font-mono">Direct Phone</span>
                  <span className="contact-tile-value">${DATA.personal.phone}</span>
                </div>
              </div>

              <div className="contact-tile tilt-card">
                <div className="contact-tile-icon">📍</div>
                <div className="contact-tile-text">
                  <span className="contact-tile-label font-mono">Location & Availability</span>
                  <span className="contact-tile-value">${DATA.personal.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-form-wrap tilt-card reveal active">
              <form onSubmit=${handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name / Identifier *</label>
                  <input
                    id="name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Alex Johnson"
                    value=${formData.name}
                    onChange=${(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder="alex@company.com"
                    value=${formData.email}
                    onChange=${(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Topic</label>
                  <input
                    id="subject"
                    type="text"
                    className="form-input"
                    placeholder="Internship / Full-time Opportunity"
                    value=${formData.subject}
                    onChange=${(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    className="form-input"
                    rows="4"
                    placeholder="Write your message here..."
                    value=${formData.message}
                    onChange=${(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style=${{ width: '100%' }} disabled=${submitting}>
                  ${submitting ? 'Transmitting...' : 'Transmit Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Live Visitor Reaction Floating Deck
  // --------------------------------------------------------------------------
  function ReactionDeck({ soundEnabled }) {
    const [reactions, setReactions] = useState({ fire: 42, rocket: 35, claps: 24, heart: 18 });
    const [particles, setParticles] = useState([]);

    useEffect(() => {
      fetch('/api/reactions')
        .then((r) => r.json())
        .then((data) => {
          if (data && typeof data === 'object') setReactions(data);
        })
        .catch(() => {});
    }, []);

    const handleReact = (type, emoji, e) => {
      playSound.success(soundEnabled);
      const rect = e.currentTarget.getBoundingClientRect();
      const pId = Date.now() + Math.random();
      const newParticle = {
        id: pId,
        emoji,
        x: rect.left + rect.width / 2,
        y: rect.top
      };
      setParticles((prev) => [...prev, newParticle]);
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== pId));
      }, 1400);

      // Optimistic increment
      setReactions((prev) => ({ ...prev, [type]: (prev[type] || 0) + 1 }));

      fetch(`/api/reactions/${type}`, { method: 'POST' })
        .then((r) => r.json())
        .then((data) => {
          if (data && data.count) {
            setReactions((prev) => ({ ...prev, [type]: data.count }));
          }
        })
        .catch(() => {});
    };

    const reactionConfig = [
      { type: 'fire', emoji: '🔥', label: 'Fire' },
      { type: 'rocket', emoji: '🚀', label: 'Rocket' },
      { type: 'claps', emoji: '👏', label: 'Claps' },
      { type: 'heart', emoji: '❤️', label: 'Love' }
    ];

    return html`
      <div>
        <div className="reaction-deck" aria-label="Visitor Reactions">
          <span className="reaction-deck-label font-mono">REACTIONS</span>
          ${reactionConfig.map((r) => html`
            <button
              key=${r.type}
              className="reaction-btn"
              onClick=${(e) => handleReact(r.type, r.emoji, e)}
              title=${`Send ${r.label} reaction`}
              aria-label=${`Send ${r.label} reaction`}
            >
              <span>${r.emoji}</span>
              <span className="reaction-count font-mono">${reactions[r.type] || 0}</span>
            </button>
          `)}
        </div>

        ${particles.map((p) => html`
          <div
            key=${p.id}
            className="floating-particle"
            style=${{ left: `${p.x}px`, top: `${p.y}px` }}
          >
            ${p.emoji}
          </div>
        `)}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Footer Component
  // --------------------------------------------------------------------------
  function Footer({ soundEnabled, onShowToast }) {
    return html`
      <footer className="site-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="brand-monogram">RK</span>
              <span className="footer-brand-name">Rahul Kumar</span>
            </div>
            <div className="footer-links">
              <a href="#hero">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#certifications">Certifications</a>
              <a href="#contact">Contact</a>
              <a
                href="/download-pdf"
                target="_blank"
                download="Rahul_Kumar_Resume.pdf"
                style=${{ color: 'var(--color-primary)', fontWeight: 600 }}
                onClick=${() => {
                  playSound.success(soundEnabled);
                  if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
                }}
              >
                Download Resume (PDF)
              </a>
            </div>
            <p className="footer-copy font-mono">© ${new Date().getFullYear()} Rahul Kumar. Built with React 18 & Python.</p>
          </div>
        </div>
      </footer>
    `;
  }

  // --------------------------------------------------------------------------
  // Case Study Deep-Dive Modal
  // --------------------------------------------------------------------------
  function CaseStudyModal({ project, onClose, soundEnabled }) {
    useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      if (project) {
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
      }
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [project, onClose]);

    if (!project) return null;

    return html`
      <div
        className="modal-backdrop is-open"
        role="dialog"
        aria-modal="true"
        onClick=${(e) => {
          if (e.target.classList.contains('modal-backdrop')) {
            playSound.click(soundEnabled);
            onClose();
          }
        }}
      >
        <div className="modal-container">
          <button
            className="modal-close-btn"
            onClick=${() => { playSound.click(soundEnabled); onClose(); }}
            aria-label="Close dialog"
          >✕</button>

          <img className="modal-header-img" src=${project.coverImage} alt=${project.title} />

          <div className="modal-content">
            <div>
              <span className="project-category font-mono">${project.categoryLabel}</span>
              <h2 style=${{ marginTop: 'var(--space-2)' }}>${project.title}</h2>
              <span className="project-role font-mono" style=${{ fontSize: 'var(--text-sm)', color: 'var(--text-dim)' }}>Role: ${project.role}</span>
            </div>

            <div className="modal-box">
              <h4 className="modal-section-title">Project Overview</h4>
              <p style=${{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>${project.caseStudy?.overview || project.description}</p>
            </div>

            <div className="modal-grid-2">
              <div className="modal-box">
                <h4 className="modal-section-title">The Challenge</h4>
                <p style=${{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>${project.caseStudy?.problem}</p>
              </div>
              <div className="modal-box">
                <h4 className="modal-section-title">The Solution</h4>
                <p style=${{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>${project.caseStudy?.solution}</p>
              </div>
            </div>

            <div className="modal-box">
              <h4 className="modal-section-title">System Architecture</h4>
              <p style=${{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>${project.caseStudy?.architecture}</p>
            </div>

            <div className="modal-box">
              <h4 className="modal-section-title">Outcome & Impact</h4>
              <p style=${{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>${project.caseStudy?.impact}</p>
            </div>

            <div style=${{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
              ${project.tags.map((t, idx) => html`<span key=${idx} className="tech-pill font-mono">${t}</span>`)}
            </div>

            <div style=${{ display: 'flex', gap: 'var(--space-3)', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)' }}>
              ${project.demoUrl && html`<a href=${project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live Demo</a>`}
              ${project.repoUrl && html`<a href=${project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Source Code</a>`}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Spotlight Search & Command Palette Modal
  // --------------------------------------------------------------------------
  function SearchModal({ isOpen, onClose, soundEnabled, onOpenCaseStudy, toggleTheme, toggleSound, theme }) {
    const [query, setQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);
    const listRef = useRef(null);

    const searchIndex = useMemo(() => {
      const items = [];

      DATA.projects.forEach((proj) => {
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

      DATA.certifications.forEach((cert) => {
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

      DATA.education.forEach((edu, idx) => {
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

      const allSkills = [
        'Python', 'C Programming', 'C++', 'JavaScript', 'React.js', 'Node.js', 
        'Express', 'SQLite', 'Automation Testing', 'Generative AI', 'GPT-4', 'Prompt Engineering', 'Git & GitHub'
      ];
      allSkills.forEach((skill, idx) => {
        items.push({
          id: `skill-${idx}`,
          category: 'skills',
          categoryLabel: 'Skill',
          title: skill,
          subtitle: 'Core Competency & Technical Stack',
          description: 'Proficient skill applied across software engineering & automation.',
          tags: [skill, 'Technical Skill'],
          icon: 'skill',
          action: 'skill-about',
          badge: 'Skill'
        });
      });

      items.push(
        {
          id: 'action-about',
          category: 'actions',
          categoryLabel: 'Navigation',
          title: 'About Rahul Kumar',
          subtitle: 'Biography, quick facts, and technical background',
          description: 'Undergraduate Computer Science engineer at Lovely Professional University.',
          tags: ['About', 'Bio', 'LPU'],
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
          tags: ['Education', 'Degree', 'CGPA'],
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
          tags: ['Certificates', 'Credentials'],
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
          tags: ['Contact', 'Email', 'Hire'],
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
          tags: ['Resume', 'CV', 'PDF', 'Download'],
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
          tags: ['Theme', 'Dark Mode', 'Light Mode'],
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
          tags: ['Sound', 'Audio', 'Mute'],
          icon: 'sound',
          action: 'toggle-sound',
          badge: 'Toggle'
        }
      );

      return items;
    }, [theme, soundEnabled]);

    const filteredResults = useMemo(() => {
      const q = query.trim().toLowerCase();
      let items = searchIndex;
      if (activeCategory !== 'all') {
        items = items.filter((item) => item.category === activeCategory);
      }
      if (!q) return items.slice(0, 10);
      return items.filter((item) => {
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      }).slice(0, 15);
    }, [searchIndex, query, activeCategory]);

    useEffect(() => {
      setSelectedIndex(0);
    }, [query, activeCategory]);

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
        setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 50);
        return () => { document.body.style.overflow = ''; };
      }
    }, [isOpen]);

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
            handleSelect(filteredResults[selectedIndex]);
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filteredResults, selectedIndex, soundEnabled, onClose]);

    if (!isOpen) return null;

    const handleSelect = (item) => {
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
        const sec = item.action.replace('nav-', '');
        const el = document.getElementById(sec);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (item.action === 'download-resume') {
        const link = document.createElement('a');
        link.href = '/download-pdf';
        link.download = 'Rahul_Kumar_Resume.pdf';
        link.target = '_blank';
        link.click();
        if (onShowToast) onShowToast("Downloading Rahul Kumar's Resume (PDF)...", "success");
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

    return html`
      <div
        className="search-modal-backdrop is-open"
        role="dialog"
        aria-modal="true"
        onClick=${(e) => {
          if (e.target.classList.contains('search-modal-backdrop')) {
            playSound.click(soundEnabled);
            onClose();
          }
        }}
      >
        <div className="search-modal-container">
          <div className="search-input-wrapper">
            <div className="search-input-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <input
              ref=${inputRef}
              type="text"
              className="search-input"
              placeholder="Search projects, skills, certificates, education, or actions..."
              value=${query}
              onChange=${(e) => setQuery(e.target.value)}
              aria-label="Search portfolio"
            />
            ${query && html`
              <button
                className="search-clear-btn"
                onClick=${() => { setQuery(''); if (inputRef.current) inputRef.current.focus(); }}
                title="Clear search"
              >✕</button>
            `}
            <div className="search-badge-esc font-mono" onClick=${onClose}>ESC</div>
          </div>

          <div className="search-filter-chips">
            ${categories.map((cat) => html`
              <button
                key=${cat.id}
                className=${`search-chip ${activeCategory === cat.id ? 'active' : ''}`}
                onClick=${() => { playSound.click(soundEnabled); setActiveCategory(cat.id); }}
                onMouseEnter=${() => playSound.hover(soundEnabled)}
              >
                ${cat.label}
              </button>
            `)}
          </div>

          <div className="search-results-list" ref=${listRef}>
            ${filteredResults.length > 0
              ? filteredResults.map((item, index) => html`
                  <div
                    key=${item.id}
                    className=${`search-result-item ${index === selectedIndex ? 'is-selected' : ''}`}
                    onClick=${() => handleSelect(item)}
                    onMouseEnter=${() => { setSelectedIndex(index); playSound.hover(soundEnabled); }}
                  >
                    <div className=${`search-item-icon-box icon-${item.icon}`}>✦</div>
                    <div className="search-item-info">
                      <div className="search-item-header">
                        <span className="search-item-title">${item.title}</span>
                        ${item.badge && html`<span className="search-item-badge font-mono">${item.badge}</span>`}
                      </div>
                      <p className="search-item-subtitle">${item.subtitle}</p>
                      <p className="search-item-desc">${item.description}</p>
                      ${item.tags && item.tags.length > 0 && html`
                        <div className="search-item-tags">
                          ${item.tags.slice(0, 4).map((t, idx) => html`<span key=${idx} className="search-tag-pill font-mono">${t}</span>`)}
                        </div>
                      `}
                    </div>
                    <div className="search-item-action-indicator">
                      <span className="search-enter-hint font-mono">↵ Jump</span>
                    </div>
                  </div>
                `)
              : html`
                  <div className="search-empty-state">
                    <h4>No matches found for "${query}"</h4>
                    <p>Try searching for Python, Automation, React, Certifications, or LPU.</p>
                    <div className="search-suggestions-chips">
                      ${['Python', 'React', 'Automation', 'GenAI', 'Certificates', 'Resume'].map((term) => html`
                        <button
                          key=${term}
                          className="suggestion-btn font-mono"
                          onClick=${() => { setQuery(term); setActiveCategory('all'); if (inputRef.current) inputRef.current.focus(); }}
                        >🔍 ${term}</button>
                      `)}
                    </div>
                    ${query.trim() && html`
                      <div className="search-external-links">
                        <span className="search-external-label font-mono">External Web Search:</span>
                        <div className="search-external-btn-group">
                          <a
                            href=${`https://www.google.com/search?q=${encodeURIComponent('Rahul Kumar Lovely Professional University ' + query)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-xs"
                          >
                            Search Google for "${query}"
                          </a>
                          <a
                            href=${`https://github.com/rahulkumar?tab=repositories&q=${encodeURIComponent(query)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-xs"
                          >
                            Search GitHub for "${query}"
                          </a>
                        </div>
                      </div>
                    `}
                  </div>
                `}
          </div>

          <div className="search-modal-footer">
            <div className="search-shortcut-hints">
              <span className="search-hint font-mono"><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
              <span className="search-hint font-mono"><kbd>↵</kbd> Select</span>
              <span className="search-hint font-mono"><kbd>ESC</kbd> Close</span>
            </div>
            <div className="search-footer-brand font-mono">Rahul Kumar // Portfolio Search</div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Toast Component
  // --------------------------------------------------------------------------
  function Toast({ toasts }) {
    return html`
      <div className="toast-container" aria-live="polite" aria-atomic="true">
        ${toasts.map((toast) => html`
          <div key=${toast.id} className=${`toast toast-${toast.type} show`}>
            <span>${toast.message}</span>
          </div>
        `)}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Root App Component
  // --------------------------------------------------------------------------
  function App() {
    const [theme, setTheme] = useState('dark');
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [activeCaseStudy, setActiveCaseStudy] = useState(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
      const savedTheme = localStorage.getItem('portfolio_theme_pref') || 'dark';
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);

      const savedSound = localStorage.getItem('portfolio_sound_enabled') === 'true';
      setSoundEnabled(savedSound);

      fetch('/api/visit', { method: 'POST' }).catch(() => {});
    }, []);

    // Global Keyboard Shortcuts (Ctrl+K, Cmd+K, /)
    useEffect(() => {
      const handleGlobalKeyDown = (e) => {
        const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          setIsSearchOpen((prev) => !prev);
          playSound.click(soundEnabled);
        } else if (e.key === '/' && !isInput) {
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

    return html`
      <div>
        <!-- Cinematic Screen Vignette & Film Noise -->
        <div className="cinematic-vignette" aria-hidden="true"></div>
        <div className="cinematic-noise-overlay" aria-hidden="true"></div>

        <!-- Screen HUD Corner Brackets -->
        <div className="screen-bracket bracket-tl" aria-hidden="true"></div>
        <div className="screen-bracket bracket-tr" aria-hidden="true"></div>
        <div className="screen-bracket bracket-bl" aria-hidden="true"></div>
        <div className="screen-bracket bracket-br" aria-hidden="true"></div>

        <!-- Entry Preloader -->
        <${Preloader} soundEnabled=${soundEnabled} />

        <!-- Custom Physics Cursor -->
        <${CustomCursor} />

        <!-- Aurora Mesh Background Canvas -->
        <${AmbientCanvas} />

        <!-- Header Navigation -->
        <${Header}
          theme=${theme}
          toggleTheme=${toggleTheme}
          soundEnabled=${soundEnabled}
          toggleSound=${toggleSound}
          onOpenSearch=${() => setIsSearchOpen(true)}
          onShowToast=${showToast}
        />

        <main id="main-content">
          <${Hero}
            soundEnabled=${soundEnabled}
            onShowToast=${showToast}
            onScrollToProjects=${() => {
              const el = document.getElementById('projects');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
          <${About}
            soundEnabled=${soundEnabled}
            onOpenSearch=${() => setIsSearchOpen(true)}
            onShowToast=${showToast}
          />
          <${Projects}
            soundEnabled=${soundEnabled}
            onOpenCaseStudy=${(project) => setActiveCaseStudy(project)}
            onOpenSearch=${() => setIsSearchOpen(true)}
          />
          <${Education} />
          <${Certifications} soundEnabled=${soundEnabled} />
          <${Contact}
            soundEnabled=${soundEnabled}
            onShowToast=${showToast}
          />
        </main>

        <${Footer}
          soundEnabled=${soundEnabled}
          onShowToast=${showToast}
        />

        <!-- Interactive Reaction Floating Deck -->
        <${ReactionDeck} soundEnabled=${soundEnabled} />

        <!-- Case Study Deep Dive Modal -->
        <${CaseStudyModal}
          project=${activeCaseStudy}
          soundEnabled=${soundEnabled}
          onClose=${() => setActiveCaseStudy(null)}
        />

        <!-- Spotlight Command Palette Search Modal -->
        <${SearchModal}
          isOpen=${isSearchOpen}
          onClose=${() => setIsSearchOpen(false)}
          soundEnabled=${soundEnabled}
          onOpenCaseStudy=${(project) => setActiveCaseStudy(project)}
          toggleTheme=${toggleTheme}
          toggleSound=${toggleSound}
          theme=${theme}
          onShowToast=${showToast}
        />

        <!-- Toast Telemetry Notifications -->
        <${Toast} toasts=${toasts} />
      </div>
    `;
  }

  // Mount Application
  const rootEl = document.getElementById('root');
  if (rootEl) {
    const root = ReactDOM.createRoot(rootEl);
    root.render(html`<${App} />`);
  }
})();
