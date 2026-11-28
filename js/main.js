/**
 * AJAY GURJAR — PREMIUM AI/ML DEVELOPER PORTFOLIO
 * Core Interactive Engine: Neural Canvas, 3D Tilt, Typewriter, Filters & Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initTypewriter();
  init3DCardTilt();
  initSynapseCanvas();
  initBackgroundNeuralCanvas();
  initSkillFilters();
  initContactForm();
  initScrollSpy();
  initCurrentYear();

  // Welcome Toast Notification
  setTimeout(() => {
    showToast('✨ Welcome to Ajay Gurjar\'s AI/ML Engineering Portfolio', 3500);
  }, 1200);
});

/* ===================================================================
   1. THEME SWITCHER (Dark & Light Mode)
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
    showToast(`Switched to ${isLight ? 'Light' : 'Dark'} Mode`, 2000);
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

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose && navMenu) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) navMenu.classList.remove('show-menu');
    });
  });

  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY >= 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
}

/* ===================================================================
   3. TYPEWRITER EFFECT WITH PRELOADED TEXT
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
      typingSpeed = 2200; // Pause when full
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
   4. 3D PERSPECTIVE TILT ON HERO CARD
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

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 12;

    inner.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

    if (specular) {
      specular.style.opacity = '1';
      specular.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255, 255, 255, 0.18) 0%, transparent 60%)`;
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
   5. INTERACTIVE SYNAPSE CANVAS (Inside Hero Card)
   =================================================================== */
function initSynapseCanvas() {
  const canvas = document.getElementById('synapse-canvas');
  const triggerBtn = document.getElementById('trigger-feedforward');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = (canvas.width = canvas.parentElement.clientWidth || 360);
  const height = (canvas.height = 120);

  // Neural Network Architecture: 3 Layers [Input: 3, Hidden: 4, Output: 2]
  const layers = [
    { count: 3, x: width * 0.15, nodes: [] },
    { count: 4, x: width * 0.50, nodes: [] },
    { count: 2, x: width * 0.85, nodes: [] }
  ];

  // Initialize node positions
  layers.forEach((layer) => {
    layer.nodes = [];
    const spacing = height / (layer.count + 1);
    for (let i = 0; i < layer.count; i++) {
      layer.nodes.push({
        x: layer.x,
        y: spacing * (i + 1),
        r: 6,
        activation: 0.3 + Math.random() * 0.4,
        targetActivation: 0.5
      });
    }
  });

  // Synapses / Connections
  const synapses = [];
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

  // Draw loop
  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw Synapses
    synapses.forEach(syn => {
      ctx.beginPath();
      ctx.moveTo(syn.src.x, syn.src.y);
      ctx.lineTo(syn.dst.x, syn.dst.y);
      ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 + syn.weight * 0.15})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw Forward Pulse
      if (syn.pulseProgress >= 0) {
        const px = syn.src.x + (syn.dst.x - syn.src.x) * syn.pulseProgress;
        const py = syn.src.y + (syn.dst.y - syn.src.y) * syn.pulseProgress;

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        syn.pulseProgress += 0.045;
        if (syn.pulseProgress > 1) {
          syn.pulseProgress = -1;
          syn.dst.activation = Math.min(1, syn.dst.activation + 0.35);
        }
      }
    });

    // Draw Nodes
    layers.forEach(layer => {
      layer.nodes.forEach(node => {
        // Outer glow ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${node.activation * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node fill
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${0.3 + node.activation * 0.7})`;
        ctx.fill();

        // Decay activation slightly
        if (node.activation > 0.3) {
          node.activation -= 0.005;
        }
      });
    });

    requestAnimationFrame(draw);
  }

  draw();

  // Trigger Feedforward Animation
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
   6. BACKGROUND NEURAL CONSTELLATION CANVAS
   =================================================================== */
function initBackgroundNeuralCanvas() {
  const canvas = document.getElementById('neural-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let mouse = { x: null, y: null, radius: 130 };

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

  const particleCount = Math.min(Math.floor((width * height) / 22000), 50);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.5 ? 'rgba(56, 189, 248, 0.45)' : 'rgba(139, 92, 246, 0.4)'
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

      // Mouse influence
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.2;
          p.y -= (dy / dist) * force * 1.2;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 110)})`;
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
   7. SKILL CATEGORY FILTERS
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
   8. CONTACT FORM VALIDATION & INTERACTION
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

    // Validate Name
    if (!nameInput.value.trim()) {
      showFieldError(nameInput, true);
      isValid = false;
    } else {
      showFieldError(nameInput, false);
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showFieldError(emailInput, true);
      isValid = false;
    } else {
      showFieldError(emailInput, false);
    }

    // Validate Message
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

    // Loading button state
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

      // Trigger client mailto directly to Ajay's address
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
      if (hasError) {
        parent.classList.add('has-error');
      } else {
        parent.classList.remove('has-error');
      }
    }
  }
}

/* ===================================================================
   9. SCROLL SPY & SECTION HIGHLIGHTING
   =================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active-link');
          } else {
            link.classList.remove('active-link');
          }
        });
      }
    });
  });
}

/* ===================================================================
   10. TOAST NOTIFICATION UTILITY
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
   11. FOOTER CURRENT YEAR
   =================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
Ajay02543414967