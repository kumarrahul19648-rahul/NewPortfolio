import React, { useEffect, useRef } from 'react';

export default function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Particles array
    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 26), 55);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.2 + 1,
        color: i % 3 === 0 ? 'rgba(99, 102, 241, ' : i % 3 === 1 ? 'rgba(6, 182, 212, ' : 'rgba(168, 85, 247, '
      });
    }

    let animationId;
    let tick = 0;

    const render = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw glowing background aurora light clouds
      const g1 = ctx.createRadialGradient(
        width * 0.25 + Math.sin(tick) * 120,
        height * 0.3 + Math.cos(tick * 0.8) * 90,
        20,
        width * 0.25 + Math.sin(tick) * 120,
        height * 0.3 + Math.cos(tick * 0.8) * 90,
        width * 0.45
      );
      g1.addColorStop(0, 'rgba(99, 102, 241, 0.08)');
      g1.addColorStop(0.6, 'rgba(99, 102, 241, 0.02)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.75 + Math.cos(tick * 0.9) * 130,
        height * 0.65 + Math.sin(tick * 0.7) * 100,
        30,
        width * 0.75 + Math.cos(tick * 0.9) * 130,
        height * 0.65 + Math.sin(tick * 0.7) * 100,
        width * 0.4
      );
      g2.addColorStop(0, 'rgba(6, 182, 212, 0.06)');
      g2.addColorStop(0.6, 'rgba(168, 85, 247, 0.02)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Render particles & connective filaments
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Subtle attraction to mouse
        const mdx = mouseX - p1.x;
        const mdy = mouseY - p1.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 160) {
          p1.x += mdx * 0.008;
          p1.y += mdy * 0.008;
        }

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color + '0.6)';
        ctx.shadowBlur = 8;
        ctx.shadowColor = p1.color + '0.8)';
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.16 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Dynamic Aurora Ambient Canvas */}
      <canvas ref={canvasRef} id="ambient-canvas" aria-hidden="true" />

      {/* Decorative Background Lighting Spotlights */}
      <div className="aurora-orb orb-1" aria-hidden="true" />
      <div className="aurora-orb orb-2" aria-hidden="true" />
      <div className="aurora-orb orb-3" aria-hidden="true" />

      {/* Subtle Film Grain Noise */}
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}
