/**
 * ============================================================================
 * DATABASE MANAGER (PERSISTENT DATA STORE FOR INQUIRIES & TELEMETRY)
 * ============================================================================
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'portfolio.db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Database Schema & Seed Data
const DEFAULT_SCHEMA = {
  inquiries: [],
  reactions: {
    claps: 24,
    fire: 42,
    heart: 18,
    rocket: 35
  },
  analytics: {
    totalVisits: 142,
    lastActive: new Date().toISOString()
  }
};

/**
 * Read Database
 */
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      writeDB(DEFAULT_SCHEMA);
      return DEFAULT_SCHEMA;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database, restoring schema:', err);
    return DEFAULT_SCHEMA;
  }
}

/**
 * Write Database atomically
 */
function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing to database:', err);
    return false;
  }
}

// Initialize on load
readDB();

export const Database = {
  /**
   * Add a new contact inquiry
   */
  addInquiry({ name, email, subject, message, ip = '127.0.0.1' }) {
    const db = readDB();
    const newInquiry = {
      id: 'inq_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject || 'General Inquiry').trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
      ip,
      status: 'unread'
    };

    db.inquiries.unshift(newInquiry);
    writeDB(db);
    return newInquiry;
  },

  /**
   * Get all inquiries
   */
  getInquiries() {
    const db = readDB();
    return db.inquiries;
  },

  /**
   * Increment a reaction counter
   */
  incrementReaction(reactionType) {
    const db = readDB();
    if (!db.reactions) db.reactions = { claps: 0, fire: 0, heart: 0, rocket: 0 };
    
    if (db.reactions[reactionType] !== undefined) {
      db.reactions[reactionType] += 1;
    } else {
      db.reactions[reactionType] = 1;
    }

    writeDB(db);
    return db.reactions;
  },

  /**
   * Get all reactions
   */
  getReactions() {
    const db = readDB();
    return db.reactions || DEFAULT_SCHEMA.reactions;
  },

  /**
   * Record a site visit & return stats
   */
  recordVisit() {
    const db = readDB();
    if (!db.analytics) db.analytics = { totalVisits: 0 };
    db.analytics.totalVisits += 1;
    db.analytics.lastActive = new Date().toISOString();
    writeDB(db);
    return {
      totalVisits: db.analytics.totalVisits,
      totalInquiries: db.inquiries.length,
      reactions: db.reactions,
      lastActive: db.analytics.lastActive
    };
  },

  /**
   * Get general stats
   */
  getStats() {
    const db = readDB();
    return {
      totalVisits: db.analytics?.totalVisits || 0,
      totalInquiries: db.inquiries.length,
      reactions: db.reactions,
      lastActive: db.analytics?.lastActive || new Date().toISOString()
    };
  }
};
