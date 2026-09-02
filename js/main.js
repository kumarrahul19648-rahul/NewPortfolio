/**
 * ============================================================================
 * MAIN CINEMATIC CONTROLLER: PRELOADER, CANVAS AURORA & SYSTEM
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Cinematic Preloader Staged Countdown
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');
  const barEl = document.getElementById('preloader-bar');

  if (preloader && counterEl && barEl) {
    let count = 0;
    const interval = setInterval(() => {
      count += Math.floor(Math.random() * 8) + 4;
      if (count >= 100) {
        count = 100;
        clearInterval(interval);
        counterEl.textContent = '100%';
        barEl.style.width = '100%';

        setTimeout(() => {
          preloader.classList.add('loaded');
          // Sound trigger if enabled
          if (window.SoundFX) window.SoundFX.success();
          setTimeout(() => {
            preloader.classList.add('hidden');
          }, 900);
        }, 300);
      } else {
        counterEl.textContent = `${count < 10 ? '0' + count : count}%`;
        barEl.style.width = `${count}%`;
      }
    }, 30);
  }

  // --------------------------------------------------------------------------
  // 2. Ambient Particle & Aurora Canvas (Lightweight, 60fps)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('ambient-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 30), 45);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: i % 2 === 0 ? 'rgba(99, 102, 241, ' : 'rgba(6, 182, 212, '
      });
    }

    function renderAurora() {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle connective filaments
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

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(renderAurora);
    }

    renderAurora();
  }

  // --------------------------------------------------------------------------
  // 3. Dynamic Local Time Clock
  // --------------------------------------------------------------------------
  function updateLocalTime() {
    const timeElement = document.getElementById('local-time-clock');
    if (!timeElement) return;

    try {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
      timeElement.textContent = `${timeString} IST`;
    } catch (e) {
      const now = new Date();
      timeElement.textContent = now.toLocaleTimeString();
    }
  }

  updateLocalTime();
  setInterval(updateLocalTime, 1000);

  // --------------------------------------------------------------------------
  // 4. Dynamic Copyright Year
  // --------------------------------------------------------------------------
  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal with IntersectionObserver
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }
});
