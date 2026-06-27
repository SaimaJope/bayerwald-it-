/* ══════════════════════════════════════════════
   HERO PARTICLES - remove this file + <script> to revert
   Mouse-reactive floating particles on hero section.
   ══════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  // respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  const hero = canvas.closest('.hero');
  let W, H;
  let mouseX = -9999, mouseY = -9999;
  let targetMouseX = -9999, targetMouseY = -9999;

  const PARTICLE_COUNT = 80;
  const MOUSE_RADIUS = 180;
  const particles = [];

  function resize() {
    const rect = hero.getBoundingClientRect();
    W = canvas.width = rect.width;
    H = canvas.height = rect.height;
  }

  function createParticle() {
    return {
      x: Math.random() * (W || 1400),
      y: Math.random() * (H || 800),
      r: Math.random() * 2.5 + 1,
      baseR: 0,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.3 - 0.05,
      opacity: Math.random() * 0.4 + 0.2,
      phase: Math.random() * Math.PI * 2,
    };
  }

  function init() {
    resize();
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = createParticle();
      p.baseR = p.r;
      particles.push(p);
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);

    // smooth mouse interpolation
    mouseX += (targetMouseX - mouseX) * 0.08;
    mouseY += (targetMouseY - mouseY) * 0.08;

    // subtle mouse glow
    if (targetMouseX > 0) {
      const grd = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 160);
      grd.addColorStop(0, 'rgba(143,203,155,0.06)');
      grd.addColorStop(1, 'rgba(143,203,155,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // gentle drift
      p.x += p.dx + Math.sin(time * 0.0005 + p.phase) * 0.15;
      p.y += p.dy + Math.cos(time * 0.0007 + p.phase) * 0.1;

      // mouse interaction - attract slightly + grow
      const ddx = p.x - mouseX;
      const ddy = p.y - mouseY;
      const dist = Math.sqrt(ddx * ddx + ddy * ddy);

      if (dist < MOUSE_RADIUS && dist > 0) {
        const t = 1 - dist / MOUSE_RADIUS;
        // soft push away
        p.x += (ddx / dist) * t * 1.2;
        p.y += (ddy / dist) * t * 1.2;
        // grow near cursor
        p.r = p.baseR + t * 2;
      } else {
        p.r += (p.baseR - p.r) * 0.05;
      }

      // wrap edges
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20;
      if (p.y > H + 20) p.y = -20;

      // pulse
      const pulse = 0.6 + Math.sin(time * 0.0012 + p.phase) * 0.4;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(199,229,205,' + (p.opacity * pulse).toFixed(3) + ')';
      ctx.fill();
    }

    // draw faint connecting lines between close particles near mouse
    if (targetMouseX > 0) {
      ctx.strokeStyle = 'rgba(143,203,155,0.06)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const dxa = a.x - mouseX;
        const dya = a.y - mouseY;
        if (Math.abs(dxa) > MOUSE_RADIUS || Math.abs(dya) > MOUSE_RADIUS) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < 8000) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(draw);
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetMouseX = e.clientX - rect.left;
    targetMouseY = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    targetMouseX = -9999;
    targetMouseY = -9999;
  });

  window.addEventListener('resize', resize);

  init();
  requestAnimationFrame(draw);
})();
