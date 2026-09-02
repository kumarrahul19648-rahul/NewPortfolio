/**
 * ============================================================================
 * PORTFOLIO DATA & CLIENT CONFIGURATION (RAHUL KUMAR)
 * ============================================================================
 */

export const PORTFOLIO_DATA = {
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
      linkedin: "https://linkedin.com/in/rahulkumar",
      twitter: "https://twitter.com"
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
      signatory: "Senthikumar TP • iamneo / LPU Punjab",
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
      signatory: "Shea Hanson, Head of Learning Content Strategy",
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
      signatory: "Satheesha B. Nanjappa, Senior VP & Head Education, Infosys Limited",
      image: "/assets/certificates/infosys_python_certificate.jpg",
      pdfUrl: "/assets/certificates/infosys_python_certificate.pdf",
      verifyUrl: "https://verify.onwingspan.com",
      description: "Official Course Completion Certificate awarded by Infosys Springboard validating core Python programming competence, algorithm design, data structures, and computational thinking."
    }
  ]
};
