/**
 * ============================================================================
 * CINEMATIC SCROLL, 3D CARD TILTS & PROGRESSIVE STORYTELLING
 * ============================================================================
 */

(function () {
  // --------------------------------------------------------------------------
  // 1. Lenis Smooth Scroll Setup
  // --------------------------------------------------------------------------
  let lenis = null;

  function initSmoothScroll() {
    if (typeof Lenis !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // --------------------------------------------------------------------------
  // 2. 3D Card Tilt with Specular Glare
  // --------------------------------------------------------------------------
  function init3DTilts() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
      // Create glare overlay if not present
      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        card.appendChild(glare);
      }

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

        // Update glare position
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.15) 0%, transparent 60%)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        glare.style.opacity = '0';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Animated Drawing Timeline Laser
  // --------------------------------------------------------------------------
  function initTimelineLaser() {
    const timelineWrap = document.querySelector('.timeline-wrap');
    const timelineTrack = document.querySelector('.timeline-track');
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (!timelineWrap || !timelineTrack) return;

    function onScroll() {
      const rect = timelineWrap.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const totalHeight = rect.height;
        const scrolledPast = windowHeight * 0.7 - rect.top;
        const progress = Math.min(Math.max(scrolledPast / totalHeight, 0), 1);

        timelineTrack.style.background = `linear-gradient(to bottom, var(--color-primary) ${progress * 100}%, var(--border-subtle) ${progress * 100}%)`;

        timelineItems.forEach(item => {
          const itemRect = item.getBoundingClientRect();
          const dot = item.querySelector('.timeline-dot');
          if (dot) {
            if (itemRect.top < windowHeight * 0.75) {
              dot.style.borderColor = 'var(--color-secondary)';
              dot.style.boxShadow = '0 0 20px var(--color-secondary)';
            } else {
              dot.style.borderColor = 'var(--color-primary)';
              dot.style.boxShadow = '0 0 10px var(--color-primary)';
            }
          }
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    init3DTilts();
    initTimelineLaser();
  });
})();
