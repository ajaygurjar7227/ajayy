/**
 * NEXUS 2.0 — FUTURE INTERFACE ENGINE
 * 3D AI Energy Sphere · Sparse Ambient Particles · Magnetic CTAs
 * Interactive Knowledge Console · Learning Journey · Progressive Disclosures
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.NEXUS_DATA;
  if (!data) return;

  initThemeSwitch();
  initCapsuleNav();
  initScrollProgress();
  initCustomCursor();
  initGenerativeArt();

  renderAbout(data);
  renderEducation(data);
  renderSkills(data);
  renderExploring(data);
  renderProjects(data);
  renderContributions(data);

  initContactDisclosure();
  initContactForm(data.profile.email);
  initMagneticButtons();
  initSectionReveals();
  initScrollSpy();
  initYear();
});

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ===================================================================
   1. DARK / LIGHT THEME PERSISTENCE
   =================================================================== */
function initThemeSwitch() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function applyTheme(isLight) {
    document.body.classList.toggle('light-theme', isLight);
    document.body.classList.toggle('dark-theme', !isLight);
  }

  let saved = null;
  try { saved = localStorage.getItem('nexus-theme'); } catch {}
  applyTheme(saved === 'light');

  btn.addEventListener('click', () => {
    const nextLight = !document.body.classList.contains('light-theme');
    applyTheme(nextLight);
    try { localStorage.setItem('nexus-theme', nextLight ? 'light' : 'dark'); } catch {}
  });
}

/* ===================================================================
   2. FLOATING CAPSULE NAVIGATION & SLIDING ACTIVE PILL
   =================================================================== */
function initCapsuleNav() {
  const shell = document.getElementById('nav-shell');
  const mobileBtn = document.getElementById('mobile-nav-btn');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  const mobileLinks = mobilePanel ? mobilePanel.querySelectorAll('.nav-item') : [];

  function setMenu(open) {
    if (!mobileBtn || !mobilePanel) return;
    mobileBtn.classList.toggle('open', open);
    mobilePanel.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (mobileBtn && mobilePanel) {
    mobileBtn.addEventListener('click', () => setMenu(!mobilePanel.classList.contains('open')));
  }

  mobileLinks.forEach((l) => l.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  function onScroll() {
    if (shell) shell.classList.toggle('is-scrolled', window.scrollY > 36);
    setTimeout(syncCapsuleIndicator, 100);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', syncCapsuleIndicator);
  onScroll();
  requestAnimationFrame(syncCapsuleIndicator);
}

function syncCapsuleIndicator() {
  const track = document.getElementById('capsule-nav-track');
  const pill = document.getElementById('nav-active-pill');
  if (!track || !pill) return;

  const active = track.querySelector('.nav-item.active');
  if (!active || active.offsetWidth === 0) {
    pill.style.opacity = '0';
    return;
  }

  pill.style.opacity = '1';
  pill.style.width = `${active.offsetWidth}px`;
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
}

/* ===================================================================
   3. SCROLL PROGRESS HAIRLINE & CUSTOM DESKTOP CURSOR
   =================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  function update() {
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? Math.min(100, (top / max) * 100).toFixed(2) : 0}%`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const fine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!dot || !ring || !fine || reduced) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let visible = false;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    if (!visible) {
      visible = true;
      dot.classList.add('is-active');
      ring.classList.add('is-active');
    }
  });

  document.addEventListener('mouseleave', () => {
    dot.classList.remove('is-active');
    ring.classList.remove('is-active');
    visible = false;
  });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, input, textarea');
    ring.classList.toggle('is-hover', Boolean(interactive));
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ===================================================================
   4. GENERATIVE DIGITAL ART PARTICLE SYSTEM (FULL-BLEED HERO)
   =================================================================== */
function initGenerativeArt() {
  const canvas = document.getElementById('generative-art-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0;
  let h = 0;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(320, rect.width || window.innerWidth);
    h = Math.max(480, rect.height || window.innerHeight);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });

  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  const count = w < 768 ? 30 : 54;
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: 1.1 + Math.random() * 1.8,
    depth: 0.4 + Math.random() * 0.8
  }));

  function frame() {
    const isLight = document.body.classList.contains('light-theme');
    // Subtle trail persistence for fluid energy feel
    ctx.fillStyle = isLight ? 'rgba(250, 248, 253, 0.22)' : 'rgba(5, 4, 10, 0.22)';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduced) {
        n.x += n.vx * n.depth;
        n.y += n.vy * n.depth;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 180) {
          n.x -= (dx / dist) * 0.65 * n.depth;
          n.y -= (dy / dist) * 0.65 * n.depth;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < 155) {
          const alpha = (1 - d / 155) * (isLight ? 0.16 : 0.28);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = isLight ? `rgba(109, 40, 217, ${alpha})` : `rgba(167, 139, 250, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? 'rgba(109, 40, 217, 0.48)' : 'rgba(196, 181, 253, 0.72)';
      ctx.fill();
    }

    if (!reduced) requestAnimationFrame(frame);
  }

  ctx.clearRect(0, 0, w, h);
  frame();
}

/* ===================================================================
   5. SECTIONS & INTERACTIVE COMPONENTS
   =================================================================== */

function renderAbout(data) {
  const mount = document.getElementById('about-mount');
  if (!mount) return;

  mount.innerHTML = `
    <div class="about-editorial">
      <div class="profile-plate" title="Refined AG Profile Area — Ready for photo">
        <span class="ag-monolith violet-text">${esc(data.profile.initials)}</span>
        <p class="profile-meta-line">Profile Photo Area &middot; NST, ADYPU</p>
      </div>

      <div>
        <p class="about-statement">
          Originally from <strong>${esc(data.profile.hometown)}</strong>, I am pursuing Computer Science and
          Engineering (AI &amp; ML) in <strong>Pune, Maharashtra</strong>—focused on strong first-principles
          foundations in Python and intelligent systems.
        </p>

        <button type="button" class="disclosure-btn" id="about-more-btn" aria-expanded="false">
          <span>Read background &amp; master&rsquo;s goal</span>
          <span class="disclosure-plus">+</span>
        </button>

        <div class="about-secondary-panel" id="about-more-panel" hidden>
          <p>${esc(data.about.paragraphs[1])}</p>
          <p>${esc(data.about.paragraphs[2])}</p>
          <div class="about-facts">
            <span><strong>Origin:</strong> Dausa, Rajasthan</span>
            <span><strong>Current:</strong> Pune, Maharashtra</span>
            <span><strong>Goal:</strong> Master&rsquo;s Degree in AI &amp; ML</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const btn = document.getElementById('about-more-btn');
  const panel = document.getElementById('about-more-panel');
  if (btn && panel) {
    btn.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.disclosure-plus').textContent = open ? '−' : '+';
    });
  }
}

function renderEducation(data) {
  const mount = document.getElementById('education-mount');
  if (!mount) return;

  const nodesHtml = data.educationStages
    .map(
      (s, i) => `
      <div class="edu-node ${i === 0 ? 'current' : ''}">
        <span class="edu-period">${esc(s.period)}</span>
        <h4>${esc(s.title)}</h4>
        <p>${esc(s.summary)}</p>
      </div>`
    )
    .join('');

  mount.innerHTML = `
    <div class="edu-architecture">
      <div class="edu-anchor">
        <h3>${esc(data.profile.institution)}</h3>
        <p class="edu-degree">${esc(data.profile.degree)}</p>
        <div class="edu-tags">
          <span>First-year student</span>
          <span>&bull;</span>
          <span>Expected graduation: ${esc(data.profile.graduation)}</span>
        </div>
      </div>

      <div class="luminous-timeline">${nodesHtml}</div>
    </div>
  `;
}

function renderSkills(data) {
  const mount = document.getElementById('skills-mount');
  if (!mount) return;

  const coreSkills = data.skills.slice(0, 3);
  let activeIdx = 0;

  function draw() {
    const s = coreSkills[activeIdx];
    mount.innerHTML = `
      <div class="knowledge-interface">
        <div class="knowledge-tabs">
          ${coreSkills
            .map(
              (item, idx) => `
            <button type="button" class="knowledge-tab ${idx === activeIdx ? 'active' : ''}" data-skill-idx="${idx}">
              <div>
                <span class="kt-name">${esc(item.name)}</span>
                <span class="kt-role">${esc(item.category)}</span>
              </div>
              <span class="kt-badge">${esc(item.level)}</span>
            </button>`
            )
            .join('')}
        </div>

        <div class="knowledge-stage">
          <div>
            <span class="mono-kicker">${esc(s.level)} &middot; ${esc(s.category)}</span>
            <h3>${esc(s.name)}</h3>
            <p class="knowledge-headline">${esc(s.headline)}</p>
            <p class="knowledge-desc">${esc(s.description)}</p>
          </div>
          <div class="knowledge-pills">
            ${s.highlights.map((h) => `<span>${esc(h)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll('.knowledge-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = Number(btn.getAttribute('data-skill-idx'));
        draw();
      });
    });
  }

  draw();
}

function renderExploring(data) {
  const mount = document.getElementById('exploring-mount');
  if (!mount) return;

  let activeIdx = 0;

  function draw() {
    const item = data.exploring[activeIdx];
    mount.innerHTML = `
      <div class="journey-rail">
        ${data.exploring
          .map(
            (m, idx) => `
          <button type="button" class="journey-btn ${idx === activeIdx ? 'active' : ''}" data-j-idx="${idx}">
            <span class="j-num">${esc(m.num)}</span>
            <span class="j-title">${esc(m.title)}</span>
          </button>`
          )
          .join('')}
      </div>

      <div class="journey-panel">
        <div class="journey-panel-copy">
          <span class="mono-kicker">${esc(item.num)} / 05 &middot; ${esc(item.tag)}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.summary)}</p>
          <span class="journey-note">${esc(item.note)}</span>
        </div>
        <button type="button" class="btn-secondary" id="journey-next-btn">Next Topic &rarr;</button>
      </div>
    `;

    mount.querySelectorAll('.journey-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = Number(btn.getAttribute('data-j-idx'));
        draw();
      });
    });

    const next = document.getElementById('journey-next-btn');
    if (next) {
      next.addEventListener('click', () => {
        activeIdx = (activeIdx + 1) % data.exploring.length;
        draw();
      });
    }
  }

  draw();
}

function buildShowcaseVisual(proj) {
  if (proj.visualType === 'nexus-site') {
    return `<div class="vis-flow"><span>FLOATING CAPSULE</span><span class="arrow">&rarr;</span><span class="on">3D AI SPHERE</span><span class="arrow">&rarr;</span><span>NEXUS 2.0</span></div>`;
  }
  if (proj.visualType === 'html-game') {
    return `<div class="vis-bars"><span style="height:40%"></span><span style="height:68%"></span><span class="peak" style="height:95%"></span><span style="height:56%"></span><span style="height:80%"></span></div>`;
  }
  if (proj.visualType === 'scratch-arcade') {
    return `<div class="vis-flow"><span>START</span><span class="arrow">&rarr;</span><span class="on">GAME LOOP</span><span class="arrow">&rarr;</span><span>SCORE</span></div>`;
  }
  return `<pre class="vis-code"><code>def check_prime(n):\n    if n &lt;= 1: return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0: return False\n    return True</code></pre>`;
}

function renderProjects(data) {
  const mount = document.getElementById('projects-mount');
  if (!mount) return;

  mount.innerHTML = `
    <div class="showcase-stack">
      ${data.projects
        .map(
          (proj, idx) => `
        <article class="showcase-item ${idx % 2 === 1 ? 'reversed' : ''}">
          <div class="showcase-visual">
            <div class="vis-head"><span>PROJECT ${esc(proj.index)}</span><span>${esc(proj.file)}</span></div>
            ${buildShowcaseVisual(proj)}
            <div class="vis-head"><span>${esc(proj.badge)}</span><span>${esc(proj.tech[0])}</span></div>
          </div>

          <div class="showcase-copy">
            <span class="mono-kicker">${esc(proj.badge)}</span>
            <h3>${esc(proj.title)}</h3>
            <div class="showcase-tech">${esc(proj.tech.join(' · '))}</div>

            <button type="button" class="disclosure-btn proj-toggle" data-proj-idx="${idx}" aria-expanded="false" style="margin-top:0;">
              <span>Inspect details &amp; links</span>
              <span class="disclosure-plus">+</span>
            </button>

            <div class="showcase-drawer" id="proj-drawer-${idx}" hidden>
              <p>${esc(proj.description)}</p>
              <div class="link-row">
                ${proj.links
                  .map(
                    (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="inline-link">${esc(l.label)} &nearr;</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </article>`
        )
        .join('')}
    </div>
  `;

  mount.querySelectorAll('.proj-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-proj-idx');
      const drawer = document.getElementById(`proj-drawer-${idx}`);
      if (!drawer) return;
      const open = drawer.hidden;
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.disclosure-plus').textContent = open ? '−' : '+';
    });
  });
}

function renderContributions(data) {
  const mount = document.getElementById('contributions-mount');
  if (!mount) return;

  let expanded = false;

  function draw() {
    const rows = expanded ? data.contributions : data.contributions.slice(0, 4);
    mount.innerHTML = `
      <div class="repo-card">
        <div class="repo-topbar">
          <span class="repo-slug">S-AI-Projects / algo</span>
          <span class="repo-count">${data.contributions.length} Verified Pull Requests (#101 &ndash; #110)</span>
        </div>
        <div>
          ${rows
            .map(
              (pr) => `
            <div class="pr-row">
              <span class="pr-id">${esc(pr.taskId)} &middot; ${esc(pr.prNumber)}</span>
              <div>
                <span class="pr-title">${esc(pr.title)}</span>
                <span class="pr-tech">${esc(pr.tech)}</span>
              </div>
              <a href="${esc(pr.url)}" target="_blank" rel="noopener noreferrer" class="inline-link">View PR &nearr;</a>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <button type="button" class="disclosure-btn" id="contrib-more-btn" aria-expanded="${expanded}">
        <span>${expanded ? 'Show fewer pull requests' : `Show all ${data.contributions.length} pull requests`}</span>
        <span class="disclosure-plus">${expanded ? '−' : '+'}</span>
      </button>
    `;

    const btn = document.getElementById('contrib-more-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        expanded = !expanded;
        draw();
      });
    }
  }

  draw();
}

/* ===================================================================
   6. CONTACT, MAGNETIC CTAS, REVEALS & SCROLL SPY
   =================================================================== */

function initContactDisclosure() {
  const btn = document.getElementById('toggle-composer-btn');
  const panel = document.getElementById('composer-panel');
  if (!btn || !panel) return;
  btn.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('.disclosure-plus').textContent = open ? '−' : '+';
  });
}

function initContactForm(targetEmail) {
  const form = document.getElementById('nexus-contact-form');
  const notice = document.getElementById('c-success-notice');
  if (!form) return;

  const nameEl = document.getElementById('c-name');
  const emailEl = document.getElementById('c-email');
  const subjectEl = document.getElementById('c-subject');
  const msgEl = document.getElementById('c-message');

  function setErr(el, show) {
    const field = el.closest('.input-field');
    if (field) field.classList.toggle('has-error', show);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameEl.value.trim()) { setErr(nameEl, true); ok = false; } else setErr(nameEl, false);
    if (!emailRe.test(emailEl.value.trim())) { setErr(emailEl, true); ok = false; } else setErr(emailEl, false);
    if (!msgEl.value.trim()) { setErr(msgEl, true); ok = false; } else setErr(msgEl, false);

    if (!ok) return;

    const subj = encodeURIComponent(subjectEl.value.trim() || `Message from ${nameEl.value.trim()}`);
    const body = encodeURIComponent(
      `Hi Ajay,\n\nName: ${nameEl.value.trim()}\nEmail: ${emailEl.value.trim()}\n\nMessage:\n${msgEl.value.trim()}`
    );

    window.location.href = `mailto:${targetEmail}?subject=${subj}&body=${body}`;
    if (notice) notice.hidden = false;
    form.reset();
  });
}

function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

function initSectionReveals() {
  const sections = document.querySelectorAll('.section-reveal');
  if (!sections.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach((s) => s.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  sections.forEach((s) => obs.observe(s));
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const items = document.querySelectorAll('.nav-item');

  function update() {
    const y = window.scrollY;
    let changed = false;
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      const h = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (y >= top && y < top + h) {
        items.forEach((link) => {
          const shouldActive = link.getAttribute('href') === `#${id}`;
          if (link.classList.contains('active') !== shouldActive) changed = true;
          link.classList.toggle('active', shouldActive);
        });
      }
    });
    if (changed) syncCapsuleIndicator();
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
  syncCapsuleIndicator();
}

function initYear() {
  const el = document.getElementById('nexus-year');
  if (el) el.textContent = new Date().getFullYear();
}
