/* ══════════════════════════════════════════════
   SIDE WAVES - remove this file + <script> + <canvas> to revert
   Flowing wave lines along page margins, mouse-reactive.
   ══════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('side-waves');
  if (!canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let W, H;
  let mouseX = -9999, mouseY = -9999;
  let smoothMouseX = -9999, smoothMouseY = -9999;

  const LINE_COUNT = 16;
  const WAVE_AMPLITUDE = 16;
  const WAVE_FREQ = 0.0025;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = document.documentElement.scrollHeight;
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);

    // smooth mouse follow
    if (mouseY > 0) {
      smoothMouseX += (mouseX - smoothMouseX) * 0.04;
      smoothMouseY += (mouseY - smoothMouseY) * 0.04;
    }

    drawWaveBundle(time, 'left');
    drawWaveBundle(time, 'right');

    requestAnimationFrame(draw);
  }

  function drawWaveBundle(time, side) {
    const baseX = side === 'left' ? 14 : W - 14;
    const dir = side === 'left' ? 1 : -1;

    // mouse proximity to this side - boosts amplitude and opacity
    let sideFactor = 0;
    if (smoothMouseX > 0) {
      const dx = side === 'left'
        ? Math.max(0, 1 - smoothMouseX / (W * 0.35))
        : Math.max(0, 1 - (W - smoothMouseX) / (W * 0.35));
      sideFactor = dx;
    }

    for (let l = 0; l < LINE_COUNT; l++) {
      const spread = (l - LINE_COUNT / 2) * 2.5;
      const center = Math.abs(l - LINE_COUNT / 2) / (LINE_COUNT / 2);
      // base opacity: thicker in center of bundle, thinner at edges
      const baseOpacity = 0.08 * (1 - center * 0.7);
      // boost when mouse is near this side
      const opacity = baseOpacity + sideFactor * 0.06 * (1 - center);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(18,49,45,' + opacity.toFixed(4) + ')';
      ctx.lineWidth = 1 - center * 0.4;

      for (let y = 0; y < H; y += 3) {
        const wave1 = Math.sin(y * WAVE_FREQ + time * 0.0003 + l * 0.25) * WAVE_AMPLITUDE;
        const wave2 = Math.sin(y * WAVE_FREQ * 2.1 + time * 0.0005 + l * 0.4) * (WAVE_AMPLITUDE * 0.35);
        const wave3 = Math.sin(y * WAVE_FREQ * 0.5 + time * 0.0002) * (WAVE_AMPLITUDE * 0.5);

        // mouse bulge - waves swell near cursor Y
        let mouseInfluence = 0;
        if (smoothMouseY > 0) {
          const dy = y - smoothMouseY;
          const falloff = Math.exp(-(dy * dy) / 120000);
          mouseInfluence = falloff * (20 + sideFactor * 15) * dir;
        }

        const x = baseX + spread + (wave1 + wave2 + wave3) * dir + mouseInfluence;

        if (y === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
    }
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.pageY;
  });

  window.addEventListener('resize', resize);

  let resizeTimer;
  window.addEventListener('scroll', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });

  resize();
  requestAnimationFrame(draw);
})();
