/**
 * ============================================================================
 * CUSTOM MAGNETIC PHYSICS CURSOR & CONTEXTUAL HOVER ENGINE
 * ============================================================================
 */

(function () {
  // Disable immediately on touch/mobile devices
  if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
    return;
  }

  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const cursorLabel = document.getElementById('cursor-label');

  if (!cursorDot || !cursorRing) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let dotX = mouseX;
  let dotY = mouseY;
  let isMoving = false;

  // Track Mouse Movement
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isMoving) {
      isMoving = true;
      document.body.classList.add('cursor-active');
    }
  });

  window.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-active');
  });

  window.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-active');
  });

  // Render Loop with Physics Easing (Lerp)
  function renderCursor() {
    // Fast responsive dot
    dotX += (mouseX - dotX) * 0.75;
    dotY += (mouseY - dotY) * 0.75;
    cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;

    // Smooth trailing ring
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;

    requestAnimationFrame(renderCursor);
  }

  requestAnimationFrame(renderCursor);

  // Contextual Hover Handlers
  function setCursorState(state, labelText = '') {
    cursorRing.className = 'cursor-ring';
    if (state) {
      cursorRing.classList.add(`cursor-${state}`);
    }
    if (cursorLabel) {
      cursorLabel.textContent = labelText;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Projects -> "EXPLORE"
    document.querySelectorAll('.project-thumbnail, .project-card').forEach(card => {
      card.addEventListener('mouseenter', () => setCursorState('view', 'EXPLORE'));
      card.addEventListener('mouseleave', () => setCursorState(null));
    });

    // 2. Email / Copy -> "COPY"
    document.querySelectorAll('#copy-email-btn, #email-address-text, .contact-tile').forEach(el => {
      el.addEventListener('mouseenter', () => setCursorState('copy', 'COPY'));
      el.addEventListener('mouseleave', () => setCursorState(null));
    });

    // 3. Marquee -> "DRAG"
    document.querySelectorAll('.marquee-container').forEach(el => {
      el.addEventListener('mouseenter', () => setCursorState('hover', 'PAUSE'));
      el.addEventListener('mouseleave', () => setCursorState(null));
    });

    // 4. Interactive Links & Buttons -> Magnetic Hover Ring
    document.querySelectorAll('a, button, .filter-btn, .theme-toggle-btn').forEach(el => {
      // Avoid overwriting specific states
      if (!el.closest('.project-card') && !el.closest('#copy-email-btn')) {
        el.addEventListener('mouseenter', () => setCursorState('hover'));
        el.addEventListener('mouseleave', () => setCursorState(null));
      }

      // Magnetic Attraction Effect on Buttons
      if (el.classList.contains('btn') || el.classList.contains('btn-icon')) {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          el.style.transform = `translate(${relX * 0.22}px, ${relY * 0.22}px) scale(1.03)`;
        });

        el.addEventListener('mouseleave', () => {
          el.style.transform = '';
        });
      }
    });
  });
})();
