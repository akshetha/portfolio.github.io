/* ============================================================
   effects.js  —  Visual effects for Akshetha Vishnu's portfolio
   All effects are profile-relevant and performance-conscious.
   ============================================================ */

/* ------------------------------------------------------------------
   UTILITY — run once DOM is ready
------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNeuralCanvas();
  initGlyphs();
  initHeroTilt();
  initAboutTilt();
  initScrollProgress();
  initSectionTitleLines();
  initCounters();
  initScrollReveal();
  initSkillsHover();
  initParallax();
});

/* ==================================================================
   1. NEURAL NETWORK CANVAS  (hero background — AI/ML identity)
      Upgraded: glowing nodes, pulsing "hotspot" nodes, brighter
      connection lines, click-to-ripple interaction
================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const ACCENT = '20,157,221';
  const NODE_COUNT = 65;
  const MAX_DIST = 150;
  let mouse = { x: -9999, y: -9999 };
  let ripples = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  // Click → ripple burst (3 concentric rings)
  canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    // Spawn 3 rings with staggered delay via offset radius
    ripples.push({ x, y, r: 0,  alpha: 0.9,  speed: 5,  width: 2.5 });
    ripples.push({ x, y, r: -18, alpha: 0.65, speed: 5,  width: 1.8 });
    ripples.push({ x, y, r: -36, alpha: 0.4,  speed: 5,  width: 1.2 });
  });

  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: Math.random() * (canvas.width || window.innerWidth),
    y: Math.random() * (canvas.height || window.innerHeight),
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2.2 + 1.2,
    pulse: Math.random() * Math.PI * 2,       // phase offset for glow pulse
    hot: i < 8,                                // 8 "hotspot" nodes glow brighter
  }));

  let frame = 0;

  function draw() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update & draw ripples
    ripples = ripples.filter(rp => rp.alpha > 0.01);
    ripples.forEach(rp => {
      if (rp.r < 0) { rp.r += rp.speed; return; } // stagger: wait until radius >= 0
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${ACCENT},${rp.alpha})`;
      ctx.lineWidth = rp.width;
      ctx.stroke();
      rp.r     += rp.speed;
      rp.alpha *= 0.96;   // slow fade — ring travels further before disappearing
    });

    // Move nodes
    nodes.forEach(n => {
      const dx = n.x - mouse.x, dy = n.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        n.vx += (dx / dist) * 0.45;
        n.vy += (dy / dist) * 0.45;
      }
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 1.3) { n.vx *= 0.94; n.vy *= 0.94; }
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width)  n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      n.pulse += 0.025;
    });

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < MAX_DIST) {
          const alpha = (1 - d / MAX_DIST) * 0.28;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${ACCENT},${alpha})`;
          ctx.lineWidth = (nodes[i].hot || nodes[j].hot) ? 1.2 : 0.8;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      const glow = n.hot ? (0.4 + 0.35 * Math.sin(n.pulse)) : 0.55;
      // Outer glow for hot nodes
      if (n.hot) {
        const gr = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
        gr.addColorStop(0, `rgba(${ACCENT},0.22)`);
        gr.addColorStop(1, `rgba(${ACCENT},0)`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT},${glow})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
}


/* ==================================================================
   2. FLOATING CODE GLYPHS  (hero overlay)
      Upgraded: random rotation, more varied sizes
================================================================== */
function initGlyphs() {
  const wrap = document.querySelector('.hero-glyphs');
  if (!wrap) return;
  wrap.querySelectorAll('span').forEach(span => {
    span.style.left             = Math.random() * 92 + '%';
    span.style.top              = Math.random() * 90 + '%';
    span.style.animationDuration = (10 + Math.random() * 20) + 's';
    span.style.animationDelay   = -(Math.random() * 22) + 's';
    span.style.fontSize         = (10 + Math.random() * 12) + 'px';
    span.style.opacity          = (0.05 + Math.random() * 0.12).toFixed(2);
    span.style.transform        = `rotate(${(Math.random() - 0.5) * 30}deg)`;
  });
}


/* ==================================================================
   3. 3-D TILT  —  hero stat cards  (XR/VR developer identity)
================================================================== */
function initHeroTilt() {
  document.querySelectorAll('.hero-stat-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -9;
      const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  9;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}


/* ==================================================================
   4. 3-D TILT  —  about highlight cards
================================================================== */
function initAboutTilt() {
  document.querySelectorAll('.about-hl-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -6;
      const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  6;
      card.style.transform = `perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}


/* ==================================================================
   5. SCROLL PROGRESS BAR  (top of viewport)
================================================================== */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}


/* ==================================================================
   6. SECTION TITLE UNDERLINE  —  draw-in animation on scroll
================================================================== */
function initSectionTitleLines() {
  const titles = document.querySelectorAll('.section-title h2');
  if (!('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('title-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.6 });

  titles.forEach(t => io.observe(t));
}


/* ==================================================================
   7. ANIMATED COUNTERS  —  key stat numbers
      Finds elements with data-count and animates them up
================================================================== */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length || !('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el    = e.target;
      const end   = parseInt(el.dataset.count, 10);
      const dur   = 1600;
      const start = performance.now();
      const tick  = now => {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3); // ease-out cubic
        el.textContent = Math.round(ease * end);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  els.forEach(el => io.observe(el));
}


/* ==================================================================
   8. SCROLL REVEAL  —  staggered fade-up for award chips & cards
================================================================== */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  // Awards cards — stagger
  document.querySelectorAll('.awards-card').forEach((el, i) => {
    el.style.opacity  = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
  });

  // Resume cards
  document.querySelectorAll('.resume-edu-card').forEach((el, i) => {
    el.style.opacity  = '0';
    el.style.transform = 'translateX(-18px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.15}s, transform 0.55s ease ${i * 0.15}s`;
  });

  // Contact link items
  document.querySelectorAll('.contact-link-item').forEach((el, i) => {
    el.style.opacity  = '0';
    el.style.transform = 'translateX(-14px)';
    el.style.transition = `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s`;
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity   = '1';
        e.target.style.transform = 'none';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.awards-card, .resume-edu-card, .contact-link-item').forEach(el => io.observe(el));
}


/* ==================================================================
   9. SKILLS MARQUEE — hover glow only (no label)
================================================================== */
function initSkillsHover() {
  // Glow effect is handled purely in CSS via .track img:hover
  // No DOM injection needed
}


/* ==================================================================
   10. HERO PARALLAX  —  background image moves slower than scroll
================================================================== */
function initParallax() {
  const hero    = document.querySelector('#hero');
  const heroBg  = hero ? hero.querySelector('img') : null;
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      heroBg.style.transform = `translateY(${y * 0.28}px)`;
    }
  }, { passive: true });
}

