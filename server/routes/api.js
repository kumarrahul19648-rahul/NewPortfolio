/**
 * ============================================================================
 * REST API ROUTES FOR PORTFOLIO BACKEND
 * ============================================================================
 */

import express from 'express';
import { Database } from '../database.js';

const router = express.Router();

// ----------------------------------------------------------------------------
// 1. Health & Status
// ----------------------------------------------------------------------------
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    developer: 'Rahul Kumar'
  });
});

// ----------------------------------------------------------------------------
// 2. Profile Data Endpoint
// ----------------------------------------------------------------------------
router.get('/profile', (req, res) => {
  res.json({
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
      { title: "Specialization", value: "Automation Testing & GenAI" }
    ]
  });
});

// ----------------------------------------------------------------------------
// 3. Projects Endpoint
// ----------------------------------------------------------------------------
router.get('/projects', (req, res) => {
  res.json([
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
  ]);
});

// ----------------------------------------------------------------------------
// 4. Contact Inquiries (Submit to Database)
// ----------------------------------------------------------------------------
router.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required fields.'
    });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  try {
    const inquiry = Database.addInquiry({
      name,
      email,
      subject,
      message,
      ip: req.ip || req.headers['x-forwarded-for'] || '127.0.0.1'
    });

    console.log(`[DATABASE] New inquiry from ${name} (${email})`);

    res.status(201).json({
      success: true,
      message: 'Your message has been received and stored successfully in the database!',
      inquiryId: inquiry.id
    });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({
      success: false,
      error: 'An internal server error occurred while saving your message.'
    });
  }
});

// ----------------------------------------------------------------------------
// 5. Inquiries List (Admin / Status)
// ----------------------------------------------------------------------------
router.get('/inquiries', (req, res) => {
  const inquiries = Database.getInquiries();
  res.json({
    total: inquiries.length,
    inquiries
  });
});

// ----------------------------------------------------------------------------
// 6. Live Reactions & Telemetry
// ----------------------------------------------------------------------------
router.get('/reactions', (req, res) => {
  res.json(Database.getReactions());
});

router.post('/reactions/:type', (req, res) => {
  const { type } = req.params;
  const validTypes = ['claps', 'fire', 'heart', 'rocket'];

  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: 'Invalid reaction type' });
  }

  const updatedReactions = Database.incrementReaction(type);
  res.json({
    success: true,
    reactions: updatedReactions
  });
});

// ----------------------------------------------------------------------------
// 7. Stats & Visits Telemetry
// ----------------------------------------------------------------------------
router.get('/stats', (req, res) => {
  res.json(Database.getStats());
});

router.post('/visit', (req, res) => {
  const stats = Database.recordVisit();
  res.json(stats);
});

export default router;
