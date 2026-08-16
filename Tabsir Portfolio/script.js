'use strict';

/* ==========================================================================
   DATA — edit these to update site content
   ========================================================================== */

const SKILL_GROUPS = [
  { title: 'Programming Languages', items: [
    { name: 'Python', icon: '🐍', level: 92 },
    { name: 'JavaScript', icon: '☕', level: 85 },
    { name: 'C++', icon: '⚙️', level: 50 },
    { name: 'SQL', icon: '🗄️', level: 82 },
  ]},
  { title: 'Frontend', items: [
    { name: 'HTML', icon: '📄', level: 95 },
    { name: 'CSS', icon: '🎨', level: 90 },
    { name: 'React', icon: '⚛️', level: 84 },
    { name: 'Flutter', icon: '📱', level: 70 },
  ]},
  { title: 'Backend', items: [
    { name: 'Flask', icon: '🧪', level: 85 },
    { name: 'FastAPI', icon: '⚡', level: 82 },
  ]},
  { title: 'AI & Data Science', items: [
    { name: 'Machine Learning', icon: '🧠', level: 88 },
    { name: 'Generative AI', icon: '✨', level: 85 },
    { name: 'Gemini', icon: '♊', level: 80 },
    { name: 'Data Science', icon: '📊', level: 87 },
  ]},
  { title: 'Tools', items: [
    { name: 'Git', icon: '🌿', level: 90 },
    { name: 'GitHub', icon: '🐙', level: 90 },
    { name: 'Figma', icon: '🎯', level: 72 },
    { name: 'Firebase', icon: '🔥', level: 78 },
    { name: 'Google Cloud', icon: '☁️', level: 74 },
    { name: 'VS Code', icon: '🧩', level: 95 },
  ]},
];

const PROJECTS = [
  {
    title: 'Smart Attendance Management System',
    tagline: 'Computer Vision',
    category: 'ai',
    desc: 'A facial-recognition based attendance system that automates check-ins for classrooms, with a real-time analytics dashboard for teachers and admins.',
    tech: ['Python', 'FastAPI', 'Flutter', 'SQLite'],
    img: 'images/attenzo.png',
    github: 'https://github.com/mdtabsirquasmi/smart-attendance-system',
    demo: '#',
  },
  {
    title: 'Blockchain Certificate Verification System',
    tagline: 'Blockchain',
    category: 'blockchain',
    desc: 'A tamper-proof platform for issuing and verifying academic certificates on-chain, eliminating fraudulent credentials with instant public verification.',
    tech: ['ALGORAND', 'React', 'Node.js', 'IPFS'],
    img: 'images/cert.png',
    github: 'https://github.com/mdtabsirquasmi/certificate-verification',
    demo: '#',
  },
  {
    title: 'D-LOCK — Secure File System',
    tagline: 'Blockchain Security',
    category: 'blockchain',
    desc: 'A decentralized file storage and access-control system using blockchain for immutable audit trails and encryption for end-to-end file security.',
    tech: ['Alogorand', 'Python', 'IPFS', 'Cryptography'],
    img: 'images/dlock.png',
    github: 'https://github.com/mdtabsirquasmi/d-lock',
    demo: '#',
  },
];

const TIMELINE = [
  { type: 'certification', date: '2025', title: 'Google Cloud & Generative AI Fundamentals', desc: 'Certified in cloud infrastructure fundamentals and applied generative AI concepts.' },
  { type: 'virtual internship', date: '2025', title: 'Embedded Systems Intern', desc: 'Completed the Embedded Systems internship program at a leading tech company.' },
  { type: 'hackathon', date: '2026', title: 'COMSYS Hackathon 6', desc: 'Reached the finals of a national hackathon, presenting an innovative solution and were in the top 5 teams of the nation.' },
  { type: 'hackathon', date: '2025', title: 'CosmoHack – Participation & Appreciation', desc: 'Received a Certificate of Participation and Appreciation for an innovative project submission.' },
  { type: 'hackathon', date: '2025', title: 'Algorand BuiltStation Kolkata – Participation & Appreciation', desc: 'Participated in the blockchain developer event organized by the Algorand Foundation and received a certificate of participation.' },
  { type: 'participation', date: '2024-2026', title: 'Multiple Hackathons, Seminars, and Technical Competitions', desc: 'Participated in 5+ technical events, demonstrating problem-solving, teamwork, and innovation skills.' },
  { type: 'certification', date: '2026', title: 'Gemini Certification', desc: 'Recognized for expertise in using Gemini AI for various applications.' },
];

/* ==========================================================================
   RENDER CONTENT
   ========================================================================== */

function renderSkills(){
  const wrap = document.getElementById('skills-groups');
  wrap.innerHTML = SKILL_GROUPS.map(group => `
    <div class="skill-group">
      <p class="skill-group-title">${group.title}</p>
      <div class="skill-cards">
        ${group.items.map(s => `
          <div class="skill-card" style="--lvl:${s.level}%">
            <span class="skill-icon" aria-hidden="true">${s.icon}</span>
            <span class="skill-name">${s.name}</span>
            <div class="skill-bar"><span></span></div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects(){
  const wrap = document.getElementById('projects-grid');
  wrap.innerHTML = PROJECTS.map(p => `
    <article class="project-card" data-category="${p.category}">
      <div class="project-img">
        <img src="${p.img}" alt="${p.title} preview" loading="lazy" width="640" height="360">
        <span class="project-tagline">${p.tagline}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tag-row">${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          <a class="btn btn-ghost" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo</a>
        </div>
      </div>
    </article>
  `).join('');
}

const TYPE_LABEL = { internship: 'Internship', hackathon: 'Hackathon', certification: 'Certification', award: 'Award' };

function renderTimeline(){
  const wrap = document.getElementById('timeline');
  wrap.innerHTML = TIMELINE.map(t => `
    <div class="timeline-item type-${t.type}">
      <span class="timeline-dot"></span>
      <div class="timeline-card">
        <div class="timeline-meta">
          <span class="timeline-type">${TYPE_LABEL[t.type]}</span>
          <span class="timeline-date">${t.date}</span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   LOADER
   ========================================================================== */

window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('is-hidden'), 700);
});

/* ==========================================================================
   THEME TOGGLE
   ========================================================================== */

function initTheme(){
  const toggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('tq-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initial = saved || (prefersLight ? 'light' : 'dark');
  if (initial === 'light') document.documentElement.setAttribute('data-theme', 'light');
  toggle.setAttribute('aria-pressed', String(initial === 'light'));

  toggle.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight){
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('tq-theme', 'dark');
      toggle.setAttribute('aria-pressed', 'false');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('tq-theme', 'light');
      toggle.setAttribute('aria-pressed', 'true');
    }
  });
}

/* ==========================================================================
   NAVBAR — scroll state, mobile menu, scroll-spy
   ========================================================================== */

function initNav(){
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('nav-burger');
  const links = document.getElementById('nav-links');
  const navAnchors = document.querySelectorAll('[data-nav]');

  const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A'){
      links.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  const sections = [...navAnchors].map(a => document.querySelector(a.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.id;
        navAnchors.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(s => s && spy.observe(s));
}

/* ==========================================================================
   SCROLL PROGRESS + BACK TO TOP
   ========================================================================== */

function initProgress(){
  const bar = document.getElementById('progress-bar');
  const backToTop = document.getElementById('back-to-top');

  const update = () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    bar.style.width = `${(scrolled / height) * 100}%`;
    backToTop.style.opacity = scrolled > 400 ? '1' : '0.35';
  };
  update();
  window.addEventListener('scroll', update, { passive: true });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==========================================================================
   CUSTOM CURSOR
   ========================================================================== */

function initCursor(){
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
  });

  const animate = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
    requestAnimationFrame(animate);
  };
  animate();

  document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
}

/* ==========================================================================
   NETWORK CANVAS BACKGROUND (signature element)
   Nodes drift and connect when close, echoing the "data / neural network"
   theme of the portfolio. Density and motion are intentionally restrained.
   ========================================================================== */

function initNetworkCanvas(){
  const canvas = document.getElementById('network-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, nodes, mouse = { x: -9999, y: -9999 };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(80, Math.floor((w * h) / 22000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }

  function accentColor(){
    return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6c7bff';
  }

  function draw(){
    ctx.clearRect(0, 0, w, h);
    const color = accentColor();
    ctx.fillStyle = color;

    for (const n of nodes){
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      const dx = n.x - mouse.x, dy = n.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120){
        n.x += dx / dist * 0.6;
        n.y += dy / dist * 0.6;
      }
    }

    for (let i = 0; i < nodes.length; i++){
      for (let j = i + 1; j < nodes.length; j++){
        const a = nodes[i], b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 140){
          ctx.globalAlpha = (1 - dist / 140) * 0.25;
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 0.6;
    for (const n of nodes){
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  resize();
  draw();
  if (reduceMotion){
    // draw a single static frame periodically instead of a raf loop
    setInterval(draw, 4000);
  }
}

/* ==========================================================================
   REVEAL ON SCROLL
   ========================================================================== */

function initReveal(){
  const targets = document.querySelectorAll('.reveal-up, .skill-card, .project-card, .timeline-item');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => io.observe(t));
}

/* ==========================================================================
   ANIMATED STAT COUNTERS
   ========================================================================== */

function initCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => io.observe(c));
}

/* ==========================================================================
   PROJECT FILTERING
   ========================================================================== */

function initFilters(){
  const bar = document.getElementById('filter-bar');
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    bar.querySelectorAll('.filter-chip').forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-selected', 'false'); });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
}

/* ==========================================================================
   CONTACT FORM (client-side validation, no backend wired up)
   ========================================================================== */

function initForm(){
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(validators).forEach(field => {
      const input = form.elements[field];
      const row = input.closest('.form-row');
      const errorEl = form.querySelector(`[data-error-for="${field}"]`);
      const result = validators[field](input.value);
      if (result !== true){
        valid = false;
        row.classList.add('has-error');
        errorEl.textContent = result;
      } else {
        row.classList.remove('has-error');
        errorEl.textContent = '';
      }
    });

    if (!valid){
      status.textContent = '';
      return;
    }

    status.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        status.textContent = `Thanks! I'll get back to you soon.`;
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        status.textContent = data?.errors?.[0]?.message || 'Something went wrong. Please try again.';
      }
    } catch (err) {
      status.textContent = 'Network error — please try again later.';
    }
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderSkills();
  renderProjects();
  renderTimeline();
  initTheme();
  initNav();
  initProgress();
  initCursor();
  initNetworkCanvas();
  initFilters();
  initForm();
  initReveal();
  initCounters();
});