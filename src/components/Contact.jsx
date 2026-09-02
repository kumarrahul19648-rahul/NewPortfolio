import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ApiService } from '../utils/api';
import { playSound } from '../utils/audio';

export default function Contact({ onShowToast, soundEnabled }) {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reactions, setReactions] = useState({ claps: 24, fire: 42, heart: 18, rocket: 35 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    // Fetch live reaction counters from database
    ApiService.getReactions().then((res) => {
      if (res) setReactions(res);
    });
  }, []);

  const handleCopyEmail = () => {
    playSound.click(soundEnabled);
    navigator.clipboard.writeText(personal.email).then(() => {
      setCopied(true);
      playSound.success(soundEnabled);
      onShowToast('Email address copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      onShowToast('Failed to copy. Please manually copy email.', 'info');
    });
  };

  const handleReaction = async (type) => {
    playSound.click(soundEnabled);
    // Optimistic UI update
    setReactions(prev => ({ ...prev, [type]: (prev[type] || 0) + 1 }));
    playSound.success(soundEnabled);
    const res = await ApiService.submitReaction(type);
    if (res?.reactions) {
      setReactions(res.reactions);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playSound.click(soundEnabled);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onShowToast('Please fill in all required fields.', 'info');
      return;
    }

    setSubmitting(true);

    try {
      const res = await ApiService.sendContactMessage(formData);
      setSubmitting(false);
      playSound.success(soundEnabled);
      onShowToast(res.message || 'Thank you! Your message has been saved to the database.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitting(false);
      onShowToast(err.message || 'Failed to send message. Please try again.', 'info');
    }
  };

  return (
    <section className="section-padding" id="contact">
      <div className="container">
        
        {/* Big Closing Title Card */}
        <div className="contact-closing-card reveal active">
          <span className="section-tag" style={{ marginBottom: 'var(--space-4)' }}>05 // INITIATE DIALOGUE</span>
          <h2 className="mega-contact-title">
            LET'S CONNECT &<br />
            <span className="text-gradient">COLLABORATE.</span>
          </h2>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Looking for a dedicated software developer intern, project collaborator, or problem solver? Let's connect!
          </p>

          {/* Live Visitor Reaction / Endorsement Widget (Connected to Database) */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-8)', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Live Database Reactions:
            </span>
            <button className="btn btn-secondary btn-sm" onClick={() => handleReaction('fire')} title="Send Fire Reaction">
              🔥 <span>{reactions.fire || 0}</span>
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => handleReaction('rocket')} title="Send Rocket Reaction">
              🚀 <span>{reactions.rocket || 0}</span>
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => handleReaction('claps')} title="Send Claps Reaction">
              👏 <span>{reactions.claps || 0}</span>
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => handleReaction('heart')} title="Send Heart Reaction">
              ❤️ <span>{reactions.heart || 0}</span>
            </button>
          </div>
        </div>

        <div className="contact-grid">
          
          {/* Left: Contact Info Cards */}
          <div className="contact-info-cards reveal active">
            
            {/* Email Card with 1-Click Copy */}
            <div className="contact-tile tilt-card">
              <div className="contact-tile-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-tile-text">
                <span className="contact-tile-label font-mono">Direct Communication</span>
                <span className="contact-tile-value">{personal.email}</span>
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleCopyEmail}
                style={{ marginLeft: 'auto' }}
                data-cursor="copy"
                data-cursor-label="COPY"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Phone Card */}
            <div className="contact-tile tilt-card">
              <div className="contact-tile-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-tile-text">
                <span className="contact-tile-label font-mono">Direct Phone</span>
                <span className="contact-tile-value">{personal.phone}</span>
              </div>
            </div>

            {/* Location Card */}
            <div className="contact-tile tilt-card">
              <div className="contact-tile-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-tile-text">
                <span className="contact-tile-label font-mono">Location & Availability</span>
                <span className="contact-tile-value">{personal.location}</span>
              </div>
            </div>

          </div>

          {/* Right: Contact Form Connected to Node.js Backend */}
          <div className="contact-form-wrap tilt-card reveal active">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label font-mono">Your Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Recruiter / Engineering Leader"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label font-mono">Email Address *</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="e.g. recruiter@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label font-mono">Subject</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Internship Opportunity / Project Collaboration"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label font-mono">Message *</label>
                <textarea
                  className="form-textarea"
                  placeholder="Hello Rahul, I saw your portfolio and would love to connect regarding..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 'var(--space-2)' }}
                disabled={submitting}
              >
                {submitting ? (
                  <span>Saving to Database...</span>
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
