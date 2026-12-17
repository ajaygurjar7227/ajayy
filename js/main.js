/**
 * AJAY GURJAR — PREMIUM PORTFOLIO ENGINE (DEEP SPACE PURPLE)
 * Core Interactive Engine: Cosmic Constellation Canvas, Synapse Visualizer,
 * 3D Holo-Card Tilt, Cursor Spotlights, Scroll Reveal, Typewriter & Form Handling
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
  initSkillFilters();
  initContributionFilters();
  initContactForm();
  initScrollSpy();
  initCurrentYear();

  // Welcome Toast Notification
  setTimeout(() => {
    showToast('✨ Welcome to Ajay Gurjar\'s Portfolio', 3500);
  }, 1200);
});

/* ===================================================================
   1. THEME SWITCHER (Deep Space Dark & Pearl Lavender Light Mode)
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
    showToast(`Switched to ${isLight ? 'Light' : 'Deep Space'} Mode`, 2000);
  });
}

/* ===================================================================
   2. MOBILE NAVIGATION & HEADER SCROLL SHADOW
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
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY >= 40);
    }
  }, { passive: true });
}

/* ===================================================================
   3. SCROLL PROGRESS HAIRLINE
   =================================================================== */
function initScrollProgress() {
  const progressFill = document.getElementById('scroll-progress-fill');
  if (!progressFill) return;

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressFill.style.width = `${progress.toFixed(2)}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ===================================================================
   4. INTERSECTION OBSERVER SCROLL REVEALS
   =================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.section-heading, .bento-panel, .education-card, .skill-card, .exploring-card, .project-item, .contributions-meta-banner, .contrib-card, .contact-details-panel, .contact-form-panel'
  );

  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = `${(idx % 3) * 65}ms`;
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
}

/* ===================================================================
   5. COSMIC CURSOR SPOTLIGHT ON GLASS CARDS
   =================================================================== */
function initCardSpotlight() {
  const cards = document.querySelectorAll('.glass-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
}

/* ===================================================================
   6. TYPEWRITER EFFECT WITH PRELOADED TEXT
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
  let typingSpeed = 90;

  target.textContent = phrases[0];

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      target.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 450;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 2200);
}

/* ===================================================================
   7. 3D PERSPECTIVE TILT ON HERO CARD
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

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9;
    const rotateY = ((x - centerX) / centerX) * 11;

    inner.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

    if (specular) {
      specular.style.opacity = '1';
      specular.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(232, 121, 249, 0.2) 0%, transparent 60%)`;
    }
  });

  container.addEventListener('mouseleave', () => {
    inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (specular) {
      specular.style.opacity = '0';
    }
  });
}

/* ===================================================================
   8. INTERACTIVE SYNAPSE CANVAS (Inside Hero Card)
   =================================================================== */
function initSynapseCanvas() {
  const canvas = document.getElementById('synapse-canvas');
  const triggerBtn = document.getElementById('trigger-feedforward');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = canvas.parentElement.clientWidth || 360);
  const height = (canvas.height = 120);

  const layers = [
    { count: 3, x: width * 0.15, nodes: [] },
    { count: 4, x: width * 0.50, nodes: [] },
    { count: 2, x: width * 0.85, nodes: [] }
  ];

  const synapses = [];

  function buildNetwork() {
    width = canvas.width = canvas.parentElement.clientWidth || 360;
    layers[0].x = width * 0.15;
    layers[1].x = width * 0.50;
    layers[2].x = width * 0.85;

    layers.forEach((layer) => {
      layer.nodes = [];
      const spacing = height / (layer.count + 1);
      for (let i = 0; i < layer.count; i++) {
        layer.nodes.push({
          x: layer.x,
          y: spacing * (i + 1),
          r: 6,
          activation: 0.35 + Math.random() * 0.4
        });
      }
    });

    synapses.length = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      const srcLayer = layers[l];
      const dstLayer = layers[l + 1];

      srcLayer.nodes.forEach(src => {
        dstLayer.nodes.forEach(dst => {
          synapses.push({
            src,
            dst,
            weight: Math.random() * 0.8 + 0.2,
            pulseProgress: -1
          });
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
      ctx.strokeStyle = `rgba(168, 85, 247, ${0.14 + syn.weight * 0.18})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (syn.pulseProgress >= 0) {
        const px = syn.src.x + (syn.dst.x - syn.src.x) * syn.pulseProgress;
        const py = syn.src.y + (syn.dst.y - syn.src.y) * syn.pulseProgress;

        ctx.beginPath();
        ctx.arc(px, py, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = '#e879f9';
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 9;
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
        ctx.arc(node.x, node.y, node.r + 2.2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(232, 121, 249, ${node.activation * 0.52})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${0.35 + node.activation * 0.65})`;
        ctx.fill();

        if (node.activation > 0.35) {
          node.activation -= 0.005;
        }
      });
    });

    requestAnimationFrame(draw);
  }

  draw();

  function feedForward() {
    synapses.forEach(syn => {
      syn.pulseProgress = Math.random() * 0.2;
    });
    showToast('⚡ Feed-forward propagated through 3 neural layers', 2500);
  }

  if (triggerBtn) {
    triggerBtn.addEventListener('click', feedForward);
  }

  canvas.addEventListener('click', feedForward);
}

/* ===================================================================
   9. DEEP SPACE STARFIELD & CONSTELLATION CANVAS
   =================================================================== */
function initBackgroundNeuralCanvas() {
  const canvas = document.getElementById('neural-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null, radius: 135 };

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

  const particleCount = Math.min(Math.floor((width * height) / 19000), 62);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    const paletteRoll = Math.random();
    let color = 'rgba(192, 132, 252, 0.52)';
    if (paletteRoll > 0.72) {
      color = 'rgba(232, 121, 249, 0.45)';
    } else if (paletteRoll < 0.18) {
      color = 'rgba(56, 189, 248, 0.35)';
    }

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.7 + 0.65,
      color
    });
  }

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
          p.x -= (dx / dist) * force * 1.1;
          p.y -= (dy / dist) * force * 1.1;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.13 * (1 - dist / 115)})`;
          ctx.lineWidth = 0.65;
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
   10. SKILL CATEGORY FILTERS
   =================================================================== */
function initSkillFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.skill-card');

  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ===================================================================
   11. OPEN SOURCE CONTRIBUTION FILTERS
   =================================================================== */
function initContributionFilters() {
  const buttons = document.querySelectorAll('.contrib-filter-btn');
  const cards = document.querySelectorAll('.contrib-card');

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
   12. CONTACT FORM VALIDATION & INTERACTION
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    if (!nameInput.value.trim()) {
      showFieldError(nameInput, true);
      isValid = false;
    } else {
      showFieldError(nameInput, false);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showFieldError(emailInput, true);
      isValid = false;
    } else {
      showFieldError(emailInput, false);
    }

    if (!messageInput.value.trim()) {
      showFieldError(messageInput, true);
      isValid = false;
    } else {
      showFieldError(messageInput, false);
    }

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

      if (successCard) {
        successCard.style.display = 'flex';
      }

      showToast('✉️ Message prepared in your email client for Ajay!', 4000);
      form.reset();
    }, 800);
  });

  function showFieldError(input, hasError) {
    const parent = input.closest('.form-input-group');
    if (parent) {
      parent.classList.toggle('has-error', hasError);
    }
  }
}

/* ===================================================================
   13. SCROLL SPY & SECTION HIGHLIGHTING
   =================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 160;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

/* ===================================================================
   14. TOAST NOTIFICATION UTILITY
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

/* ===================================================================
   15. FOOTER CURRENT YEAR
   =================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
