/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & DATA SOURCE: RAHUL KUMAR
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. Personal & Hero Information
  // --------------------------------------------------------------------------
  personal: {
    name: "Rahul Kumar",
    role: "Aspiring Software Developer & Computer Science Undergraduate",
    tagline: "Building intelligent software systems, automation testing workflows, and modern web applications.",
    availability: "Available for Internships & Full-Time Developer Roles",
    bio: "I am a Computer Science undergraduate (B.Tech at Lovely Professional University) with a strong foundation in Python, C/C++, web development, and problem solving. Passionate about creating impactful software, exploring Generative AI, and building automated systems that solve real-world challenges.",
    location: "Punjab / India • Open to Global Opportunities",
    email: "krahul53314@gmail.com",
    phone: "+91 9546407370",
    resumeUrl: "assets/rahul_kumar_resume.pdf",
    socials: {
      github: "https://github.com/rahulkumar",
      linkedin: "https://linkedin.com/in/rahulkumar",
      twitter: "https://twitter.com",
      dribbble: "https://dribbble.com"
    }
  },

  // --------------------------------------------------------------------------
  // 2. Key High-Level Stats
  // --------------------------------------------------------------------------
  stats: [
    { number: "8.2", label: "CGPA @ LPU B.Tech" },
    { number: "90%", label: "Class 12th (92% Math)" },
    { number: "02+", label: "Industry Certifications" }
  ],

  // --------------------------------------------------------------------------
  // 3. Quick Facts
  // --------------------------------------------------------------------------
  quickFacts: [
    { title: "Education", value: "B.Tech CSE @ Lovely Professional University" },
    { title: "Core Languages", value: "Python • C • C++ • JavaScript" },
    { title: "Web Tech", value: "HTML5 • CSS3 • JavaScript (ES6+)" },
    { title: "Specializations", value: "Automation Testing • GenAI • Logic" }
  ],

  // --------------------------------------------------------------------------
  // 4. Categorized Skills Matrix
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: ["Python", "C Programming", "C++", "JavaScript (ES6+)"]
    },
    {
      category: "Web & Frontend Development",
      icon: "layout",
      items: ["HTML5", "CSS3", "Responsive UI", "DOM Manipulation", "Modern Layouts", "Web Vitals"]
    },
    {
      category: "Core Computer Science & Logic",
      icon: "cpu",
      items: ["Mathematics (92%)", "Data Structures & Algorithms", "Problem Solving", "Logical Thinking", "Automation Testing"]
    },
    {
      category: "Emerging Tech & Tools",
      icon: "terminal",
      items: ["Generative AI (GPT-4)", "Git & GitHub", "PyTest / Testing Workflows", "Infosys Springboard Certified"]
    }
  ],

  // --------------------------------------------------------------------------
  // 5. Featured Projects & Case Studies
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "fire-automation-system",
      title: "Fire Automation Testing System",
      category: "fullstack",
      categoryLabel: "Systems & Automation",
      role: "Lead Developer",
      coverImage: "assets/images/project-4.jpg",
      metric: "100% Automated Safety Validation",
      description: "Developed an automated fire safety testing system designed to systematically simulate and validate emergency fire-response functions.",
      tags: ["Python", "Automation Testing", "Safety Logic", "Quality Assurance"],
      demoUrl: "https://github.com/rahulkumar",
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
      title: "Cinematic Developer Portfolio",
      category: "frontend",
      categoryLabel: "Frontend & UI/UX",
      role: "Frontend Developer & Designer",
      coverImage: "assets/images/project-1.jpg",
      metric: "Awwwards-Level UI / 100 Web Vitals",
      description: "A sleek, cinematic, high-performance personal portfolio built from scratch to showcase skills, projects, and developer journey.",
      tags: ["HTML5", "CSS3", "JavaScript", "Lenis Scroll", "GSAP Motion"],
      demoUrl: "#hero",
      repoUrl: "https://github.com/rahulkumar",
      caseStudy: {
        overview: "Designed and built an award-winning personal digital presence with smooth physics motion, custom cursor, and zero bloated frameworks.",
        problem: "Generic templates fail to convey technical craftsmanship, individuality, and high performance.",
        solution: "Crafted custom animations, Web Audio feedback, 3D tilt cards, and accessible semantic layouts.",
        architecture: "Modular HTML5/CSS3/ESNext with Lenis smooth scroll and responsive CSS grid systems.",
        impact: "Achieved sub-second load times and an engaging interactive showcase experience."
      }
    },
    {
      id: "calculator-python",
      title: "Python Arithmetic Calculator",
      category: "fullstack",
      categoryLabel: "Python Application",
      role: "Software Developer",
      coverImage: "assets/images/project-3.jpg",
      metric: "Precision Arithmetic Engine",
      description: "Developed a comprehensive calculator application using Python to perform common and advanced arithmetic operations with a simple, user-friendly interface.",
      tags: ["Python", "GUI / Logic", "Arithmetic Algorithms", "Error Handling"],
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
      categoryLabel: "AI & Innovation",
      role: "AI Technologist",
      coverImage: "assets/images/project-2.jpg",
      metric: "Certified GPT-4 Specialization",
      description: "Deep exploration and implementation of Generative AI workflows with ChatGPT & GPT-4 models certified by LinkedIn Learning (32 Hours).",
      tags: ["Python", "Generative AI", "GPT-4", "Prompt Engineering", "OpenAI"],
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

  // --------------------------------------------------------------------------
  // 6. Education & Academic Journey
  // --------------------------------------------------------------------------
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Lovely Professional University (LPU), Punjab",
      period: "1 July 2025 — 1 July 2029",
      score: "Current CGPA: 8.2",
      description: "Studying core computer science curriculum: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, and Software Engineering.",
      tags: ["Python", "C/C++", "Data Structures", "Web Development", "Algorithms"]
    },
    {
      degree: "Class 12th — Senior Secondary (Science)",
      institution: "R M College, Saharsa, Bihar",
      period: "June 2022 — 2024",
      score: "Percentage: 90% (Mathematics: 92%)",
      description: "Completed higher secondary education with distinction in Mathematics (92%) and Physics, building a solid analytical foundation.",
      tags: ["Mathematics (92%)", "Physics", "Chemistry", "Analytical Thinking"]
    },
    {
      degree: "Class 10th — Secondary School",
      institution: "Kiran Public School, Madhepura, Bihar",
      period: "June 2021 — 2022",
      score: "Percentage: 89.2%",
      description: "Graduated with academic excellence, developing an early passion for technology, mathematics, and creative problem solving.",
      tags: ["Academic Excellence", "Science & Tech", "Mathematics"]
    }
  ],

  // --------------------------------------------------------------------------
  // 7. Certifications
  // --------------------------------------------------------------------------
  certifications: [
    {
      title: "Introduction to Generative AI with ChatGPT",
      issuer: "LinkedIn Learning",
      date: "10 November 2025",
      details: "32 Hours • GPT-4 • Artificial Intelligence (AI) • Generative AI Workflows"
    },
    {
      title: "Introduction to Python",
      issuer: "Infosys Springboard",
      date: "22 July 2026",
      details: "Course Completion Certificate • Python Fundamentals & Data Handling"
    }
  ]
};

// Expose globally
window.PORTFOLIO_DATA = PORTFOLIO_DATA;
