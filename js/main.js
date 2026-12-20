/**
 * AJAY GURJAR — EDITORIAL DEEP SPACE PURPLE ENGINE
 * Handles: Cosmos/Ivory Theme Switch, Scroll Progress, Scroll Reveals,
 * Typewriter, 3D Geodesic Neural Sphere Visualizer, Constellation Backdrop,
 * PR Directory Filters & Contact Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initScrollReveal();
  initTypewriter();
  initLatentSphereCanvas();
  initBackgroundNeuralCanvas();
  initContributionFilters();
  initContactForm();
  initScrollSpy();
  initCurrentYear();

  setTimeout(() => {
    showToast('✨ Welcome to Ajay Gurjar\'s Portfolio', 3000);
  }, 1100);
});

/* ===================================================================
   1. THEME SWITCHER (Cosmos Dark & Ivory Light)
   =================================================================== */
function initThemeToggle() {
  const themeButton = document.getElementById('theme-button');
  const themeLabel = document.getElementById('theme-label');
  if (!themeButton) return;

  function syncLabel(isLight) {
    if (themeLabel) themeLabel.textContent = isLight ? 'Ivory' : 'Cosmos';
  }

  const savedTheme = localStorage.getItem('ajay-portfolio-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    syncLabel(true);
  } else {
    syncLabel(false);
  }

  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('ajay-portfolio-theme', isLight ? 'light' : 'dark');
    syncLabel(isLight);
    showToast(`Theme: ${isLight ? 'Ivory Lavender (Light)' : 'Deep Space Purple (Dark)'}`, 2000);
  });
}

/* ===================================================================
   2. NAVIGATION & MOBILE DRAWER
   =================================================================== */
function initNavigation() {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('header');

  function closeMenu() {
    if (navMenu) navMenu.classList.remove('show-menu');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
  }

  if (navClose) navClose.addEventListener('click', closeMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY >= 36);
  }, { passive: true });
}

/* ===================================================================
   3. SCROLL PROGRESS HAIRLINE
   =================================================================== */
function initScrollProgress() {
  const fill = document.getElementById('scroll-progress-fill');
  if (!fill) return;

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.width = `${max > 0 ? Math.min(100, (scrollTop / max) * 100).toFixed(2) : 0}%`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ===================================================================
   4. SCROLL REVEAL OBSERVER
   =================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.manifesto-banner, .narrative-chapter, .about-pillars-pane, .edu-plaque, .horizon-stage, .blueprint-cell, .explore-strip-row, .case-study, .pr-directory-toolbar, .pr-table-row, .contact-directory-col, .contact-form-panel'
  );

  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = `${(idx % 3) * 50}ms`;
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -25px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ===================================================================
   5. TYPEWRITER
   =================================================================== */
function initTypewriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;

  const phrases = [
    'Introductory AI Concepts',
    'Python Problem-Solving',
    'Computer Science Fundamentals',
    'Foundational Programming Logic',
    'Web Development Basics'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;
  let speed = 90;

  target.textContent = phrases[0];

  function tick() {
    const phrase = phrases[phraseIndex];

    if (isDeleting) {
      target.textContent = phrase.substring(0, charIndex - 1);
      charIndex--;
      speed = 35;
    } else {
      target.textContent = phrase.substring(0, charIndex + 1);
      charIndex++;
      speed = 80;
    }

    if (!isDeleting && charIndex === phrase.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 420;
    }

    setTimeout(tick, speed);
  }

  setTimeout(tick, 2200);
}

/* ===================================================================
   6. 3D GEODESIC LATENT SPHERE VISUALIZER (Hero Zone 3)
   =================================================================== */
function initLatentSphereCanvas() {
  const canvas = document.getElementById('synapse-canvas');
  const triggerBtn = document.getElementById('trigger-feedforward');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 320;
  const height = 260;
  canvas.height = height;

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth || 320;
  }
  resize();
  window.addEventListener('resize', resize);

  // Build Fibonacci Sphere Lattice (34 latent nodes)
  const totalNodes = 34;
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const nodes = [];

  for (let i = 0; i < totalNodes; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / totalNodes);
    nodes.push({
      ox: Math.cos(theta) * Math.sin(phi),
      oy: Math.sin(theta) * Math.sin(phi),
      oz: Math.cos(phi),
      pulse: 0
    });
  }

  // Edges between nearby sphere points
  const edges = [];
  for (let i = 0; i < totalNodes; i++) {
    for (let j = i + 1; j < totalNodes; j++) {
      const dx = nodes[i].ox - nodes[j].ox;
      const dy = nodes[i].oy - nodes[j].oy;
      const dz = nodes[i].oz - nodes[j].oz;
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 0.78) {
        edges.push([i, j]);
      }
    }
  }

  let rotY = 0;
  let rotX = 0.25;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let waveEnergy = 0;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    targetTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.04;
    targetTiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.03;
  });

  canvas.addEventListener('mouseleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
  });

  function propagatePulse() {
    waveEnergy = 1;
    nodes.forEach((n, idx) => {
      setTimeout(() => {
        n.pulse = 1;
      }, (idx % 12) * 35);
    });
    showToast('⚡ Signal propagated across 3D latent neural sphere', 2200);
  }

  if (triggerBtn) triggerBtn.addEventListener('click', propagatePulse);
  canvas.addEventListener('click', propagatePulse);

  function render() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.body.classList.contains('light-theme');
    const radius = Math.min(width, height) * 0.36;
    const cx = width / 2;
    const cy = height / 2;

    rotY += 0.0055 + targetTiltY;
    rotX += targetTiltX * 0.4;
    if (waveEnergy > 0) waveEnergy = Math.max(0, waveEnergy - 0.015);

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const projected = nodes.map(n => {
      // Rotate around Y then X
      const x1 = n.ox * cosY - n.oz * sinY;
      const z1 = n.oz * cosY + n.ox * sinY;
      const y2 = n.oy * cosX - z1 * sinX;
      const z2 = z1 * cosX + n.oy * sinX;

      const scale = 2.6 / (2.6 - z2 * 0.65);
      if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - 0.02);

      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
        scale,
        pulse: n.pulse
      };
    });

    // Draw Edges
    edges.forEach(([a, b]) => {
      const pa = projected[a];
      const pb = projected[b];
      const depth = (pa.z + pb.z + 2) / 4;
      const energyBoost = Math.max(pa.pulse, pb.pulse) * 0.45;
      const alpha = Math.min(0.85, 0.08 + depth * 0.24 + energyBoost);

      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = isLight
        ? `rgba(109, 40, 217, ${alpha})`
        : `rgba(192, 132, 252, ${alpha})`;
      ctx.lineWidth = energyBoost > 0.15 ? 1.5 : 0.9;
      ctx.stroke();
    });

    // Draw Nodes depth-sorted
    projected
      .slice()
      .sort((a, b) => a.z - b.z)
      .forEach(p => {
        const depthAlpha = Math.max(0.2, Math.min(1, (p.z + 1.2) / 2.2));
        const r = (2.6 + p.pulse * 2.5) * p.scale;

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        if (p.pulse > 0.1) {
          ctx.fillStyle = isLight ? '#a21caf' : '#f0abfc';
          ctx.shadowColor = '#e879f9';
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(109, 40, 217, ${depthAlpha})`
            : `rgba(192, 132, 252, ${depthAlpha})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   7. SUBTLE DEEP SPACE STARFIELD CANVAS
   =================================================================== */
function initBackgroundNeuralCanvas() {
  const canvas = document.getElementById('neural-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15,
    r: Math.random() * 1.3 + 0.5,
    alpha: Math.random() * 0.45 + 0.2
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.body.classList.contains('light-theme');

    stars.forEach(s => {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0) s.x = width;
      if (s.x > width) s.x = 0;
      if (s.y < 0) s.y = height;
      if (s.y > height) s.y = 0;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(109, 40, 217, ${s.alpha * 0.45})`
        : `rgba(216, 180, 254, ${s.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* ===================================================================
   8. OPEN SOURCE PR TABLE FILTERS
   =================================================================== */
function initContributionFilters() {
  const buttons = document.querySelectorAll('.contrib-filter-btn');
  const rows = document.querySelectorAll('.pr-table-row');
  if (!buttons.length || !rows.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-contrib-filter');

      rows.forEach(row => {
        const types = row.getAttribute('data-contrib-type') || '';
        if (filter === 'all' || types.includes(filter)) {
          row.classList.remove('is-hidden');
          row.classList.add('is-visible');
        } else {
          row.classList.add('is-hidden');
        }
      });
    });
  });
}

/* ===================================================================
   9. CONTACT FORM VALIDATION & MAILTO COMPOSER
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const successCard = document.getElementById('form-feedback-success');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  function setError(input, show) {
    const parent = input.closest('.form-input-group');
    if (parent) parent.classList.toggle('has-error', show);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameInput.value.trim()) { setError(nameInput, true); isValid = false; } else setError(nameInput, false);
    if (!emailRegex.test(emailInput.value.trim())) { setError(emailInput, true); isValid = false; } else setError(emailInput, false);
    if (!messageInput.value.trim()) { setError(messageInput, true); isValid = false; } else setError(messageInput, false);

    if (!isValid) {
      showToast('⚠️ Please fill in all required fields.', 3000);
      return;
    }

    const btnText = submitBtn.querySelector('.btn-text-content');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    const btnArrow = submitBtn.querySelector('.btn-arrow-icon');

    if (btnText && btnSpinner && btnArrow) {
      btnText.textContent = 'Preparing Message...';
      btnSpinner.style.display = 'inline-block';
      btnArrow.style.display = 'none';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      const subject = encodeURIComponent(subjectInput.value.trim() || `Inquiry from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(
        `Hi Ajay,\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`
      );

      window.location.href = `mailto:ajaygurjar7227@gmail.com?subject=${subject}&body=${body}`;

      if (btnText && btnSpinner && btnArrow) {
        btnText.textContent = 'Email Drafted!';
        btnSpinner.style.display = 'none';
        btnArrow.style.display = 'inline-block';
        submitBtn.disabled = false;
      }

      if (successCard) successCard.style.display = 'flex';
      showToast('✉️ Message prepared in your email client for Ajay!', 4000);
      form.reset();
    }, 650);
  });
}

/* ===================================================================
   10. SCROLL SPY & TOASTS & YEAR
   =================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function update() {
    const y = window.scrollY;
    sections.forEach(sec => {
      const top = sec.offsetTop - 160;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (y >= top && y < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function showToast(message, duration = 3000) {
  const wrapper = document.getElementById('toast-wrapper');
  if (!wrapper) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<span>${message}</span>`;
  wrapper.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function initCurrentYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
