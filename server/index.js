/**
 * ============================================================================
 * MAIN FULL-STACK NODE.JS / EXPRESS SERVER
 * ============================================================================
 */

import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import apiRouter from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const app = express();
const PORT = process.env.PORT || (process.env.NODE_ENV === 'production' ? 8080 : 5000);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets (images, PDF resume, icons)
app.use('/assets', express.static(path.join(rootDir, 'assets')));
app.use('/public', express.static(path.join(rootDir, 'public')));

// Mount REST API
app.use('/api', apiRouter);

// Serve compiled React frontend in production (dist directory)
const distPath = path.join(rootDir, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/assets')) {
    return next();
  }
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.json({
      message: 'Rahul Kumar Full-Stack Portfolio Server',
      status: 'online',
      apiEndpoints: '/api/profile, /api/projects, /api/contact, /api/reactions, /api/stats',
      note: 'Please run "npm run build" to build the React frontend distribution'
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 RAHUL KUMAR FULL-STACK SERVER IS RUNNING`);
  console.log(`🌐 Live Website: http://localhost:${PORT}`);
  console.log(`📡 Backend API:  http://localhost:${PORT}/api/profile`);
  console.log(`💾 Database:     Persistent SQLite / JSON Store Active`);
  console.log(`==================================================\n`);
});
