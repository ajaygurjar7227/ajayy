/**
 * AJAY GURJAR — EDITORIAL DEEP SPACE PURPLE ENGINE
 * Handles: Theme Toggle, Floating Nav & Scroll Spy, Scroll Progress Bar,
 * Scroll Reveal, Card Spotlight, Typewriter, 3D Monolith Tilt,
 * Neural Synapse & Constellation Canvases, Contribution Filters & Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initScrollReveal();
  initCardSpotlight();
  initTypewriter();
  init3DCardTilt();
  initSynapseCanvas();
  initBackgroundNeuralCanvas();
  initContributionFilters();
  initContactForm();
  initScrollSpy();
  initCurrentYear();

  setTimeout(() => {
    showToast('✨ Welcome to Ajay Gurjar\'s Portfolio', 3200);
  }, 1100);
});

/* ===================================================================
   1. THEME SWITCHER (Deep Space Dark & Editorial Ivory Light)
   =================================================================== */
function initThemeToggle() {
  const themeButton = document.getElementById('theme-button');
  if (!themeButton) return;

  const savedTheme = localStorage.getItem('ajay-portfolio-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('ajay-portfolio-theme', isLight ? 'light' : 'dark');
    showToast(`Switched to ${isLight ? 'Ivory Lavender (Light)' : 'Deep Space Purple (Dark)'}`, 2200);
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
  const progressFill = document.getElementById('scroll-progress-fill');
  if (!progressFill) return;

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
    progressFill.style.width = `${pct.toFixed(2)}%`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ===================================================================
   4. SCROLL REVEAL OBSERVER
   =================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.section-header-split, .manifesto-quote, .editorial-block, .edu-masthead, .curriculum-index-list, .spine-step, .capability-row, .explore-tile, .showcase-row, .repo-console-bar, .pr-ledger-item, .contact-directory-col, .contact-form-panel'
  );

  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ===================================================================
   5. CURSOR SPOTLIGHT ON GLASS PANELS
   =================================================================== */
function initCardSpotlight() {
  document.querySelectorAll('.glass-panel').forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      panel.style.setProperty('--my', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    });
  });
}

/* ===================================================================
   6. TYPEWRITER TICKER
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
   7. 3D TILT ON PORTRAIT MONOLITH
   =================================================================== */
function init3DCardTilt() {
  const container = document.getElementById('ai-hero-card');
  if (!container) return;

  const inner = container.querySelector('.ai-card-glass');
  const specular = document.getElementById('card-specular');
  if (!inner) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;

    inner.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;

    if (specular) {
      specular.style.opacity = '1';
      specular.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(232, 121, 249, 0.18) 0%, transparent 60%)`;
    }
  });

  container.addEventListener('mouseleave', () => {
    inner.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (specular) specular.style.opacity = '0';
  });
}

/* ===================================================================
   8. INTERACTIVE SYNAPSE CANVAS
   =================================================================== */
function initSynapseCanvas() {
  const canvas = document.getElementById('synapse-canvas');
  const triggerBtn = document.getElementById('trigger-feedforward');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 360;
  const height = 112;
  canvas.height = height;

  const layers = [
    { count: 3, x: 0, nodes: [] },
    { count: 4, x: 0, nodes: [] },
    { count: 2, x: 0, nodes: [] }
  ];
  const synapses = [];

  function buildNetwork() {
    width = canvas.width = canvas.parentElement.clientWidth || 340;
    layers[0].x = width * 0.14;
    layers[1].x = width * 0.50;
    layers[2].x = width * 0.86;

    layers.forEach(layer => {
      layer.nodes = [];
      const spacing = height / (layer.count + 1);
      for (let i = 0; i < layer.count; i++) {
        layer.nodes.push({
          x: layer.x,
          y: spacing * (i + 1),
          r: 5.8,
          activation: 0.35 + Math.random() * 0.4
        });
      }
    });

    synapses.length = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      layers[l].nodes.forEach(src => {
        layers[l + 1].nodes.forEach(dst => {
          synapses.push({ src, dst, weight: Math.random() * 0.8 + 0.2, pulseProgress: -1 });
        });
      });
    }
  }

  buildNetwork();
  window.addEventListener('resize', buildNetwork);

  function draw() {
    ctx.clearRect(0, 0, width, height);

    synapses.forEach(syn => {
      ctx.beginPath();
      ctx.moveTo(syn.src.x, syn.src.y);
      ctx.lineTo(syn.dst.x, syn.dst.y);
      ctx.strokeStyle = `rgba(168, 85, 247, ${0.16 + syn.weight * 0.2})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (syn.pulseProgress >= 0) {
        const px = syn.src.x + (syn.dst.x - syn.src.x) * syn.pulseProgress;
        const py = syn.src.y + (syn.dst.y - syn.src.y) * syn.pulseProgress;

        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#e879f9';
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        syn.pulseProgress += 0.045;
        if (syn.pulseProgress > 1) {
          syn.pulseProgress = -1;
          syn.dst.activation = Math.min(1, syn.dst.activation + 0.35);
        }
      }
    });

    layers.forEach(layer => {
      layer.nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(232, 121, 249, ${node.activation * 0.55})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${0.38 + node.activation * 0.62})`;
        ctx.fill();

        if (node.activation > 0.35) node.activation -= 0.005;
      });
    });

    requestAnimationFrame(draw);
  }

  draw();

  function feedForward() {
    synapses.forEach(syn => {
      syn.pulseProgress = Math.random() * 0.2;
    });
    showToast('⚡ Feed-forward propagated through 3 neural layers', 2400);
  }

  if (triggerBtn) triggerBtn.addEventListener('click', feedForward);
  canvas.addEventListener('click', feedForward);
}

/* ===================================================================
   9. DEEP SPACE CONSTELLATION CANVAS
   =================================================================== */
function initBackgroundNeuralCanvas() {
  const canvas = document.getElementById('neural-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null, radius: 130 };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const count = Math.min(Math.floor((width * height) / 21000), 54);
  const particles = Array.from({ length: count }, () => {
    const roll = Math.random();
    let color = 'rgba(192, 132, 252, 0.48)';
    if (roll > 0.72) color = 'rgba(232, 121, 249, 0.42)';
    else if (roll < 0.16) color = 'rgba(103, 232, 249, 0.34)';

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26,
      r: Math.random() * 1.6 + 0.6,
      color
    };
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.05;
          p.y -= (dy / dist) * force * 1.05;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 * (1 - dist / 115)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   10. OPEN SOURCE PR LEDGER FILTERS
   =================================================================== */
function initContributionFilters() {
  const buttons = document.querySelectorAll('.contrib-filter-btn');
  const cards = document.querySelectorAll('.pr-ledger-item');

  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-contrib-filter');

      cards.forEach(card => {
        const types = card.getAttribute('data-contrib-type') || '';
        if (filter === 'all' || types.includes(filter)) {
          card.classList.remove('is-hidden');
          card.classList.add('is-visible');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/* ===================================================================
   11. CONTACT FORM VALIDATION & MAILTO COMPOSER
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
    }, 700);
  });
}

/* ===================================================================
   12. SCROLL SPY
   =================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function update() {
    const y = window.scrollY;
    sections.forEach(sec => {
      const top = sec.offsetTop - 170;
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

/* ===================================================================
   13. TOAST UTILITY & FOOTER YEAR
   =================================================================== */
function showToast(message, duration = 3000) {
  const wrapper = document.getElementById('toast-wrapper');
  if (!wrapper) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<span>${message}</span>`;
  wrapper.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

function initCurrentYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
