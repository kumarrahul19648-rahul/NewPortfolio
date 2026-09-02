/**
 * REST API Client Service
 */

const API_BASE = '/api';

export const ApiService = {
  async getProfile() {
    try {
      const res = await fetch(`${API_BASE}/profile`);
      if (!res.ok) throw new Error('Failed to fetch profile');
      return await res.json();
    } catch (err) {
      console.warn('Using local fallback for profile:', err);
      return null;
    }
  },

  async getProjects() {
    try {
      const res = await fetch(`${API_BASE}/projects`);
      if (!res.ok) throw new Error('Failed to fetch projects');
      return await res.json();
    } catch (err) {
      console.warn('Using local fallback for projects:', err);
      return null;
    }
  },

  async sendContactMessage(data) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to send message');
    return json;
  },

  async getReactions() {
    try {
      const res = await fetch(`${API_BASE}/reactions`);
      if (!res.ok) throw new Error('Failed to fetch reactions');
      return await res.json();
    } catch (err) {
      return { claps: 24, fire: 42, heart: 18, rocket: 35 };
    }
  },

  async submitReaction(type) {
    try {
      const res = await fetch(`${API_BASE}/reactions/${type}`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to submit reaction');
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async recordVisit() {
    try {
      await fetch(`${API_BASE}/visit`, { method: 'POST' });
    } catch (e) {}
  }
};
