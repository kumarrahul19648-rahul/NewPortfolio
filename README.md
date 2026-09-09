# 🚀 Rahul Kumar — Full-Stack React + Node.js + Database Cinematic Portfolio

A modern, full-stack personal portfolio and developer platform built with **React 18**, **Node.js (Express REST API)**, an embedded **Persistent Database**, **Lenis Smooth Scroll**, and **Web Audio API** sound synthesis.

---

## 🏗️ Full-Stack Architecture & Features

```
                                  ┌────────────────────────┐
                                  │      React 18 Client   │
                                  │ (Vite / Components UI) │
                                  └───────────┬────────────┘
                                              │ HTTP / JSON API
                                              ▼
                                  ┌────────────────────────┐
                                  │   Node.js Express API  │
                                  │ (REST Routes / Proxy)  │
                                  └───────────┬────────────┘
                                              │ Atomic Read/Write
                                              ▼
                                  ┌────────────────────────┐
                                  │   Persistent Database  │
                                  │ (Inquiries, Reactions) │
                                  └────────────────────────┘
```

### 1. Frontend (React 18 + Vite)
- **Modular Component System**: `Preloader`, `CustomCursor`, `AmbientCanvas`, `Header`, `Hero`, `About`, `Projects`, `CaseStudyModal`, `SearchModal`, `Education`, `Certifications`, `Contact`, `Footer`, `Toast`.
- **Spotlight Search & Command Palette**: Instant full-text search across projects, skills, education, certifications, and quick links (`Ctrl+K` / `⌘K` / `/`).
- **In-Page Project Filter**: Live real-time keyword filtering in the projects section.
- **Magnetic Custom Cursor**: Smooth physics lerp cursor morphing dynamically over projects and actions.
- **Continuous Skills Marquee**: Dual-directional infinite marquee for core programming and tools.
- **3D Card Tilt**: Mouse-following 3D perspective with specular glare on cards.
- **Web Audio FX**: Synthesizes micro-clicks and airy whooshes without external audio assets.
- **Dark / Light Modes**: Instant theme switching with persistent local storage.

### 2. Backend (Node.js + Express REST API)
- `GET /api/profile`: Serves Rahul Kumar's background, education, and credentials.
- `GET /api/projects`: Serves case studies with deep-dive technical data.
- `POST /api/contact`: Validates and saves inbound messages directly to the database.
- `GET /api/inquiries`: Admin/inbox API to view all received contact inquiries.
- `GET /api/reactions` & `POST /api/reactions/:type`: Live interactive visitor reaction telemetry.
- `GET /api/stats`: Real-time visit and inquiry counts.

### 3. Database Layer (Persistent Store)
- Stored at `server/data/portfolio.db.json` with atomic writes:
  - `inquiries`: Stores contact submissions with timestamps and unique IDs (`inq_...`).
  - `reactions`: Persistent reaction counters (`🔥 fire`, `🚀 rocket`, `👏 claps`, `❤️ heart`).
  - `analytics`: Tracks total site visits and activity.

---

## 🚀 Quick Start & Running Locally

### Development Mode (Concurrent React + Express on Port 8080)
Runs the React Vite frontend at `http://localhost:8080/` with automatic launch in Google Chrome and backend API proxying to Express on port `5000`:
```bash
npm run dev
```
Then visit: **`http://localhost:8080/`**

### Production Mode
Builds the React client and serves both API + Frontend on port `8080`:
```bash
npm run build
npm start
```
Then visit: **`http://localhost:8080/`**

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check API server health status |
| `GET` | `/api/profile` | Retrieve Rahul Kumar's profile & credentials |
| `GET` | `/api/projects` | List all projects and case study details |
| `POST` | `/api/contact` | Submit contact form inquiry to the database |
| `GET` | `/api/inquiries` | View all submitted inquiries in the database |
| `GET` | `/api/reactions` | Get current reaction telemetry |
| `POST` | `/api/reactions/:type`| Increment live reaction (`fire`, `rocket`, `claps`, `heart`) |
| `GET` | `/api/stats` | View total visits and engagement analytics |

---

## 📄 License
MIT License. Built for Rahul Kumar.
