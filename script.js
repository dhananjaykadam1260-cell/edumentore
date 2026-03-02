// ============================
// EDUMENTORE — script.js
// ============================

/* ---- DATA ---- */
const courses = [
  { id:1, emoji:'🎨', title:'UI/UX Design Mastery', category:'design', tag:'Design', rating:4.9, students:'12.4K', price:'$49', duration:'32 hrs' },
  { id:2, emoji:'⚛️', title:'React & Next.js: Full-Stack', category:'dev', tag:'Development', rating:4.8, students:'21K', price:'$59', duration:'45 hrs' },
  { id:3, emoji:'📊', title:'Data Science with Python', category:'data', tag:'Data & AI', rating:4.9, students:'9.2K', price:'$54', duration:'38 hrs' },
  { id:4, emoji:'🚀', title:'Product Management 101', category:'business', tag:'Business', rating:4.7, students:'7.6K', price:'$44', duration:'28 hrs' },
  { id:5, emoji:'🤖', title:'Machine Learning Foundations', category:'data', tag:'Data & AI', rating:4.9, students:'15K', price:'$69', duration:'52 hrs' },
  { id:6, emoji:'💼', title:'Growth Marketing Strategy', category:'business', tag:'Business', rating:4.8, students:'5.8K', price:'$39', duration:'22 hrs' },
  { id:7, emoji:'🖥️', title:'Node.js & Backend APIs', category:'dev', tag:'Development', rating:4.7, students:'11K', price:'$54', duration:'40 hrs' },
  { id:8, emoji:'🌈', title:'Brand Identity & Motion', category:'design', tag:'Design', rating:4.8, students:'6.4K', price:'$49', duration:'30 hrs' },
];

const mentors = [
  { name:'Sarah Kim', role:'Lead Designer @ Google', img:'https://i.pravatar.cc/160?img=5', tags:['UI Design','Figma','Branding'], sessions:240, students:1850 },
  { name:'Dr. Marcus Wei', role:'Staff Engineer @ Meta', img:'https://i.pravatar.cc/160?img=12', tags:['React','Node.js','Systems'], sessions:310, students:2400 },
  { name:'Anya Osei', role:'Data Lead @ Netflix', img:'https://i.pravatar.cc/160?img=47', tags:['Python','ML','SQL'], sessions:198, students:1620 },
  { name:'Rafael Torres', role:'Co-founder @ TechStudio', img:'https://i.pravatar.cc/160?img=68', tags:['Startups','Growth','Strategy'], sessions:175, students:1200 },
];

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  renderCourses('all');
  renderMentors();
  initFilters();
  initPriceToggle();
  initCounters();
});

/* ---- NAV ---- */
function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

/* ---- REVEAL ON SCROLL ---- */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger reveal for siblings
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        let delay = 0;
        siblings.forEach(el => {
          if (el === entry.target || entry.target.contains(el)) {
            el.style.transitionDelay = delay + 'ms';
            el.classList.add('visible');
            delay += 80;
          }
        });
        entry.target.style.transitionDelay = '0ms';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---- RENDER COURSES ---- */
function renderCourses(filter) {
  const grid = document.getElementById('course-grid');
  const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);

  grid.innerHTML = '';
  filtered.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'course-card reveal';
    card.style.transitionDelay = (i * 80) + 'ms';
    card.innerHTML = `
      <div class="course-thumb" style="background: ${thumbBg(c.category)}">${c.emoji}</div>
      <div class="course-body">
        <div class="course-tag">${c.tag}</div>
        <div class="course-title">${c.title}</div>
        <div class="course-meta">
          <span class="course-rating">★ ${c.rating}</span>
          <span class="course-students">${c.students} students</span>
        </div>
        <div class="course-footer">
          <span class="course-price">${c.price}</span>
          <span class="course-duration">${c.duration}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openCourseToast(c));
    grid.appendChild(card);
  });

  // Trigger reveal for new cards
  requestAnimationFrame(() => {
    grid.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  });
}

function thumbBg(cat) {
  const map = {
    design: 'linear-gradient(135deg, #FDE8CC, #F9C784)',
    dev: 'linear-gradient(135deg, #CCE8F4, #84C4F9)',
    data: 'linear-gradient(135deg, #CCF4E2, #84F9B6)',
    business: 'linear-gradient(135deg, #F4CCE8, #F984D0)',
  };
  return map[cat] || '#F5F0E8';
}

/* ---- FILTERS ---- */
function initFilters() {
  document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      animateGrid(filter);
    });
  });
}

function animateGrid(filter) {
  const grid = document.getElementById('course-grid');
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';
  setTimeout(() => {
    renderCourses(filter);
    grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 200);
}

/* ---- RENDER MENTORS ---- */
function renderMentors() {
  const grid = document.getElementById('mentor-grid');
  mentors.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'mentor-card reveal';
    card.style.transitionDelay = (i * 100) + 'ms';
    card.innerHTML = `
      <img src="${m.img}" alt="${m.name}" class="mentor-img" />
      <div class="mentor-name">${m.name}</div>
      <div class="mentor-role">${m.role}</div>
      <div class="mentor-tags">${m.tags.map(t => `<span class="mentor-tag">${t}</span>`).join('')}</div>
      <div class="mentor-stats">
        <div><strong>${m.sessions}</strong> Sessions</div>
        <div><strong>${m.students.toLocaleString()}</strong> Students</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---- PRICE TOGGLE ---- */
function initPriceToggle() {
  const btn = document.getElementById('price-toggle');
  let isAnnual = false;

  btn.addEventListener('click', () => {
    isAnnual = !isAnnual;
    btn.classList.toggle('active', isAnnual);

    document.querySelectorAll('.price-num').forEach(el => {
      const target = isAnnual
        ? parseInt(el.dataset.annual)
        : parseInt(el.dataset.monthly);
      animateNumber(el, parseInt(el.textContent), target, 400);
    });
  });
}

function animateNumber(el, from, to, duration) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * ease);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ---- COUNTER ANIMATION ---- */
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.stat-num');
        nums.forEach(el => {
          const target = parseInt(el.dataset.target);
          animateNumber(el, 0, target, 1800);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) observer.observe(statsEl);
}

/* ---- TOAST NOTIFICATION ---- */
function openCourseToast(course) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">${course.emoji}</div>
    <div class="toast-content">
      <div class="toast-title">${course.title}</div>
      <div class="toast-sub">Click to enroll — ${course.price}</div>
    </div>
    <button class="toast-close">✕</button>
  `;

  // Toast styles
  Object.assign(toast.style, {
    position: 'fixed', bottom: '24px', right: '24px', zIndex: '9999',
    background: '#1A1612', color: '#F5F0E8',
    padding: '16px 20px', borderRadius: '16px',
    display: 'flex', alignItems: 'center', gap: '12px',
    boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
    cursor: 'pointer', maxWidth: '360px',
    transform: 'translateX(120%)', transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
    fontFamily: "'DM Sans', sans-serif"
  });

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
  });

  // Close
  const close = () => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 400);
  };

  toast.querySelector('.toast-close').addEventListener('click', (e) => {
    e.stopPropagation();
    close();
  });

  // Auto dismiss
  setTimeout(close, 4000);
}

/* ---- SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- CURSOR GLOW (desktop) ---- */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position: 'fixed', width: '300px', height: '300px',
    borderRadius: '50%', pointerEvents: 'none',
    background: 'radial-gradient(circle, rgba(201,150,58,0.08) 0%, transparent 70%)',
    transform: 'translate(-50%, -50%)', zIndex: '0',
    transition: 'left 0.1s, top 0.1s',
  });
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}