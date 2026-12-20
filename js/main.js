/**
 * DEEP SPACE PURPLE — ARCHITECTURAL MONOGRAPH REDESIGN
 * Core Interactive Engine: Theme Toggle & Persistence, Responsive 3D Neural Lattice,
 * Left Spine + Overlay Drawer Navigation, Ledger Filters, Typewriter & Form
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initScrollReveal();
  initTypewriter();
  initHeroAICanvas();
  initSkillDashboardFilters();
  initJournalFilters();
  initContactForm();
  initScrollSpy();
  initCurrentYear();

  setTimeout(() => {
    showToast('Welcome to Ajay Gurjar\'s Portfolio Monograph', 2600);
  }, 900);
});

/* ===================================================================
   1. DARK / LIGHT THEME TOGGLE & PERSISTENCE
   =================================================================== */
function initThemeToggle() {
  const btn = document.getElementById('theme-button');
  const label = document.getElementById('theme-label');
  if (!btn) return;

  function applyLabel(isLight) {
    if (label) label.textContent = isLight ? 'LIGHT' : 'DARK';
  }

  const saved = localStorage.getItem('ajay-portfolio-theme');
  if (saved === 'light') {
    document.body.classList.add('light-theme');
    applyLabel(true);
  } else {
    applyLabel(false);
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('ajay-portfolio-theme', isLight ? 'light' : 'dark');
    applyLabel(isLight);
    showToast(`Switched to ${isLight ? 'Gallery Lavender Light' : 'Deep Space Purple Dark'} Mode`, 2000);
  });
}

/* ===================================================================
   2. SLIDE-OUT DIRECTORY DRAWER & SCROLL CHROME
   =================================================================== */
function initNavigation() {
  const drawer = document.getElementById('nav-menu');
  const toggle = document.getElementById('nav-toggle');
  const closeBtn = document.getElementById('nav-close');
  const links = document.querySelectorAll('.drawer-list .nav-link');
  const header = document.getElementById('header');

  function closeDrawer() {
    if (drawer) drawer.classList.remove('show-menu');
  }

  if (toggle && drawer) toggle.addEventListener('click', () => drawer.classList.add('show-menu'));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  links.forEach(l => l.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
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
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.width = `${max > 0 ? Math.min(100, (top / max) * 100).toFixed(2) : 0}%`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ===================================================================
   4. SCROLL REVEAL OBSERVER
   =================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.chapter-header-row, .dossier-article, .pillar-cell, .degree-monument-banner, .roadmap-phase, .curric-cell, .ledger-row, .specimen-col, .flagship-project, .triptych-col, .pr-row, .contact-monument-head, .giant-email-band, .underline-composer'
  );

  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = `${(idx % 4) * 40}ms`;
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ===================================================================
   5. HERO TOPIC TYPEWRITER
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

  let idx = 0;
  let charIdx = phrases[0].length;
  let deleting = false;
  let delay = 90;

  target.textContent = phrases[0];

  function tick() {
    const word = phrases[idx];
    if (deleting) {
      target.textContent = word.substring(0, charIdx - 1);
      charIdx--;
      delay = 34;
    } else {
      target.textContent = word.substring(0, charIdx + 1);
      charIdx++;
      delay = 78;
    }

    if (!deleting && charIdx === word.length) {
      delay = 2100;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      idx = (idx + 1) % phrases.length;
      delay = 420;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 2100);
}

/* ===================================================================
   6. HERO ATMOSPHERIC 3D NEURAL LATTICE CANVAS
   =================================================================== */
function initHeroAICanvas() {
  const canvas = document.getElementById('hero-ai-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const triggerBtn = document.getElementById('trigger-pulse-btn');

  let width = 0;
  let height = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width || 680);
    height = Math.max(320, rect.height || 620);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  const count = 34;
  const golden = (1 + Math.sqrt(5)) / 2;
  const nodes = [];

  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / golden;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    nodes.push({
      ox: Math.cos(theta) * Math.sin(phi),
      oy: Math.sin(theta) * Math.sin(phi),
      oz: Math.cos(phi),
      pulse: 0
    });
  }

  const edges = [];
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = nodes[i].ox - nodes[j].ox;
      const dy = nodes[i].oy - nodes[j].oy;
      const dz = nodes[i].oz - nodes[j].oz;
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 0.78) edges.push([i, j]);
    }
  }

  let rotY = 0.25;
  let rotX = 0.2;
  let mouseShiftX = 0;
  let mouseShiftY = 0;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseShiftY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.025;
    mouseShiftX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.018;
  });

  canvas.addEventListener('mouseleave', () => {
    mouseShiftX = 0;
    mouseShiftY = 0;
  });

  function emitPulse() {
    nodes.forEach((n, i) => {
      setTimeout(() => { n.pulse = 1; }, (i % 12) * 32);
    });
    showToast('AI lattice signal propagated', 1800);
  }

  canvas.addEventListener('click', emitPulse);
  if (triggerBtn) triggerBtn.addEventListener('click', emitPulse);

  function render() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.body.classList.contains('light-theme');
    const cx = width * 0.58;
    const cy = height * 0.44;
    const radius = Math.min(width, height) * 0.34;

    rotY += 0.0036 + mouseShiftY;
    rotX += mouseShiftX * 0.3;

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    const pts = nodes.map(n => {
      const x1 = n.ox * cosY - n.oz * sinY;
      const z1 = n.oz * cosY + n.ox * sinY;
      const y2 = n.oy * cosX - z1 * sinX;
      const z2 = z1 * cosX + n.oy * sinX;
      const scale = 2.6 / (2.6 - z2 * 0.55);
      if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - 0.02);

      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
        scale,
        pulse: n.pulse
      };
    });

    edges.forEach(([a, b]) => {
      const pa = pts[a];
      const pb = pts[b];
      const alpha = Math.min(0.6, 0.05 + ((pa.z + pb.z + 2) / 4) * 0.16 + Math.max(pa.pulse, pb.pulse) * 0.42);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = isLight ? `rgba(137, 80, 217, ${alpha})` : `rgba(200, 165, 255, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    pts.forEach(p => {
      const alpha = Math.max(0.18, Math.min(0.92, (p.z + 1.2) / 2.2));
      const r = (2.2 + p.pulse * 2.5) * p.scale;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = p.pulse > 0.1
        ? (isLight ? '#8950D9' : '#F8F3FF')
        : (isLight ? `rgba(137, 80, 217, ${alpha})` : `rgba(165, 107, 255, ${alpha})`);
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   7. SKILLS LEDGER CATEGORY FILTERS
   =================================================================== */
function initSkillDashboardFilters() {
  const tabs = document.querySelectorAll('.dash-tab');
  const rows = document.querySelectorAll('.dash-module');
  if (!tabs.length || !rows.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-skill-filter');
      rows.forEach(row => {
        const cat = row.getAttribute('data-skill-cat') || '';
        const visible = filter === 'all' || cat === filter;
        row.classList.toggle('is-hidden', !visible);
        if (visible) row.classList.add('is-visible');
      });
    });
  });
}

/* ===================================================================
   8. DEVELOPER JOURNAL PR FILTERS
   =================================================================== */
function initJournalFilters() {
  const buttons = document.querySelectorAll('.contrib-filter-btn');
  const entries = document.querySelectorAll('.journal-entry');
  if (!buttons.length || !entries.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-contrib-filter');
      entries.forEach(entry => {
        const types = entry.getAttribute('data-contrib-type') || '';
        const visible = filter === 'all' || types.includes(filter);
        entry.classList.toggle('is-hidden', !visible);
        if (visible) entry.classList.add('is-visible');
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
    const group = input.closest('.form-input-group');
    if (group) group.classList.toggle('has-error', show);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameInput.value.trim()) { setError(nameInput, true); valid = false; } else setError(nameInput, false);
    if (!emailRegex.test(emailInput.value.trim())) { setError(emailInput, true); valid = false; } else setError(emailInput, false);
    if (!messageInput.value.trim()) { setError(messageInput, true); valid = false; } else setError(messageInput, false);

    if (!valid) {
      showToast('Please fill in all required fields.', 2800);
      return;
    }

    const btnText = submitBtn.querySelector('.btn-text-content');
    const spinner = submitBtn.querySelector('.btn-spinner');
    const arrow = submitBtn.querySelector('.btn-arrow-icon');

    if (btnText && spinner && arrow) {
      btnText.textContent = 'Preparing Draft...';
      spinner.style.display = 'inline-block';
      arrow.style.display = 'none';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      const subject = encodeURIComponent(subjectInput.value.trim() || `Inquiry from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(
        `Hi Ajay,\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`
      );

      window.location.href = `mailto:ajaygurjar7227@gmail.com?subject=${subject}&body=${body}`;

      if (btnText && spinner && arrow) {
        btnText.textContent = 'Email Client Opened';
        spinner.style.display = 'none';
        arrow.style.display = 'inline-block';
        submitBtn.disabled = false;
      }

      if (successCard) successCard.style.display = 'block';
      showToast('Email draft prepared for ajaygurjar7227@gmail.com', 3800);
      form.reset();
    }, 600);
  });
}

/* ===================================================================
   10. SCROLL SPY (LEFT SPINE & DIRECTORY DRAWER), TOASTS & YEAR
   =================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function update() {
    const y = window.scrollY;
    sections.forEach(sec => {
      const top = sec.offsetTop - 180;
      const h = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (y >= top && y < top + h) {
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
  toast.textContent = message;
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
