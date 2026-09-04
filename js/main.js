/**
 * AMRIT PORTFOLIO — MAIN CONTROLLER
 */
document.addEventListener('DOMContentLoaded', () => {
  lucide?.createIcons();

  renderAboutStats();
  renderSkills();
  renderProjects('all');
  renderJourney();
  renderAchievements();
  renderExploring();
  renderContactLinks();
  renderContactSocials();

  initTheme();
  initMobileNav();
  initScrollEffects();
  initReveal();
  initProjectFilters();
  initProjectsMore();
  initModal();
  initContactForm();
});

function ri() {
  setTimeout(() => {
    lucide?.createIcons();
  }, 40);
}
const projectState = { activeFilter: 'all', showAll: false };

/* ── RENDERERS ── */

function renderAboutStats() {
  const el = document.getElementById('aboutStats');
  const info = portfolioData?.personalInfo;
  if (!el || !info?.quickStats) return;
  el.innerHTML = info.quickStats.map(s => `
    <div class="stat-card">
      <div class="stat-card-label">${s.label}</div>
      <div class="stat-card-val">${s.value}</div>
    </div>`).join('');
}

function renderSkills() {
  const el = document.getElementById('skillsGrid');
  if (!el || !portfolioData?.skills) return;
  el.innerHTML = portfolioData.skills.map(cat => `
    <div class="skill-card reveal">
      <div class="skill-card-head">
        <div class="skill-icon"><i data-lucide="${cat.icon || 'sparkles'}"></i></div>
        <div class="skill-cat-title">${cat.category}</div>
      </div>
      <p class="skill-cat-desc">${cat.description}</p>
      <div class="skill-list">
        ${cat.items.map(item => `
          <div class="skill-item${item.featured ? ' skill-item-featured' : ''}">
            <div class="skill-row">
              <span class="skill-name">${item.name}</span>
              <span class="skill-level">${item.level}</span>
            </div>
            <div class="skill-progress" role="progressbar" aria-label="${item.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.percent || 0}">
              <span style="width:${item.percent || 0}%"></span>
            </div>
          </div>`).join('')}
      </div>
    </div>`).join('');
  ri();
}

function renderProjects(filter = projectState.activeFilter) {
  const el = document.getElementById('projectsGrid');
  if (!el || !portfolioData?.projects) return;
  projectState.activeFilter = filter;
  const fullList = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filter);
  const list = filter === 'all' && !projectState.showAll ? fullList.slice(0, 3) : fullList;
  updateProjectsMore(fullList.length, filter);

  if (!list.length) {
    el.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-3);padding:2rem;">No projects in this category yet.</p>`;
    return;
  }
  const projectPreview = p => {
    if (p.image) return `<img src="${p.image}" alt="${p.title}" loading="lazy">`;
    if (p.visual === 'gpa') return `
      <div class="project-visual project-visual-gpa" aria-hidden="true">
        <div class="visual-window">
          <div class="visual-window-bar"><span></span><span></span><span></span></div>
          <div class="visual-gpa-row"><span>Mathematics</span><strong>A</strong></div>
          <div class="visual-gpa-row"><span>Physics</span><strong>A-</strong></div>
          <div class="visual-gpa-row"><span>Chemistry</span><strong>B+</strong></div>
          <div class="visual-gpa-total"><span>Estimated GPA</span><strong>3.67</strong></div>
        </div>
      </div>`;
    if (p.visual === 'games') return `
      <div class="project-visual project-visual-games" aria-hidden="true">
        <div class="visual-game-top"><span>MINI GAMES</span><strong>Score&nbsp; 120</strong></div>
        <div class="visual-game-grid">${Array(9).fill('<span></span>').join('')}</div>
        <div class="visual-game-actions"><span>Play</span><span>Reset</span></div>
      </div>`;
    return `
      <div class="project-visual project-visual-planner" aria-hidden="true">
        <div class="visual-window">
          <div class="visual-window-bar"><span></span><span></span><span></span></div>
          <p class="visual-planner-title">Today&apos;s study plan</p>
          <div class="visual-task done"><i></i><span>JavaScript practice</span></div>
          <div class="visual-task"><i></i><span>Physics revision</span></div>
          <div class="visual-task"><i></i><span>Python basics</span></div>
        </div>
      </div>`;
  };

  el.innerHTML = list.map(p => `
    <div class="project-card reveal">
      <div class="project-thumb">
        ${projectPreview(p)}
        <span class="project-cat-badge">${p.categoryLabel}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.shortDesc}</p>
        <div class="project-tags">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          ${p.liveUrl && p.liveUrl !== '#'
            ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Live Demo <i data-lucide="external-link" style="width:14px;height:14px;"></i></a>`
            : `<span class="project-live-unavailable" aria-label="Live demo coming soon"><i data-lucide="clock-3"></i> Live demo soon</span>`}
          <button class="btn btn-outline btn-sm" onclick="openModal('${p.id}')">View Details</button>
          ${p.githubUrl && p.githubUrl !== '#' ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub</a>` : ''}
        </div>
      </div>
    </div>`).join('');
  ri();
  initReveal();
}

function updateProjectsMore(total, filter) {
  const wrap = document.getElementById('projectsMore');
  const button = document.getElementById('projectsMoreButton');
  if (!wrap || !button) return;
  const canToggle = filter === 'all' && total > 3;
  wrap.hidden = !canToggle;
  if (!canToggle) return;
  button.innerHTML = projectState.showAll
    ? 'Show fewer projects <i data-lucide="chevron-up" style="width:16px;height:16px;"></i>'
    : 'View all projects <i data-lucide="chevron-down" style="width:16px;height:16px;"></i>';
  ri();
}

function renderJourney() {
  const el = document.getElementById('timelineWrap');
  if (!el || !portfolioData?.journey) return;
  el.innerHTML = portfolioData.journey.map(item => `
    <div class="timeline-item reveal">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-meta">
          <span class="timeline-year">${item.year}</span>
          <span class="timeline-org">${item.organization}</span>
        </div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.description}</p>
      </div>
    </div>`).join('');
  initReveal();
}

function renderAchievements() {
  const el = document.getElementById('achievementsGrid');
  if (!el || !portfolioData?.achievements) return;
  el.innerHTML = portfolioData.achievements.map(a => `
    <div class="achievement-card reveal">
      <span class="achievement-badge">
        <i data-lucide="${a.icon || 'award'}" style="width:13px;height:13px;"></i>${a.badgeText}
      </span>
      <h3 class="achievement-title">${a.title}</h3>
      <div class="achievement-meta">${a.issuer} · ${a.date}</div>
      <p class="achievement-desc">${a.description}</p>
    </div>`).join('');
  ri();
  initReveal();
}

function renderExploring() {
  const el = document.getElementById('exploringGrid');
  if (!el || !portfolioData?.exploring) return;
  el.innerHTML = portfolioData.exploring.map(e => `
    <div class="exploring-card reveal">
      <div class="exploring-badge">${e.badge}</div>
      <div class="exploring-title">${e.title}</div>
      <p class="exploring-desc">${e.description}</p>
    </div>`).join('');
  initReveal();
}

function renderContactLinks() {
  const el = document.getElementById('contactLinks');
  if (!el || !portfolioData?.socials) return;
  el.innerHTML = portfolioData.socials.map(s => `
    <a href="${s.url}" target="_blank" rel="noopener" class="contact-link-item">
      <div class="contact-link-icon"><i class="${s.icon || 'fa-solid fa-link'}" aria-hidden="true"></i></div>
      <div>
        <div class="contact-link-label">${s.platform}</div>
        <div class="contact-link-val">${s.label}</div>
      </div>
    </a>`).join('');
  ri();
}

function renderContactSocials() {
  const el = document.getElementById('contactSocials');
  if (!el || !portfolioData?.socialProfiles) return;
  const visibleProfiles = portfolioData.socialProfiles.filter(s => s.visible || s.url);
  el.innerHTML = visibleProfiles.map(s => {
    const icon = `<i class="${s.icon || 'fa-solid fa-link'}" aria-hidden="true"></i><span>${s.platform}</span>`;
    return s.url
      ? `<a href="${s.url}" target="_blank" rel="noopener" class="contact-social-link" data-platform="${s.platform.toLowerCase()}" aria-label="Visit my ${s.platform} profile" title="${s.platform}">${icon}</a>`
      : `<span class="contact-social-link contact-social-pending" data-platform="${s.platform.toLowerCase()}" aria-disabled="true" aria-label="${s.platform} profile link will be added soon" title="Add your ${s.platform} URL in js/data.js">${icon}</span>`;
  }).join('');
}

/* ── INTERACTIONS ── */

function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;
  const saved = localStorage.getItem('amrit-theme') || 'light';
  html.setAttribute('data-theme', saved);
  setIcon(saved);

  btn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('amrit-theme', next);
    setIcon(next);
  });

  function setIcon(t) {
    icon?.setAttribute('data-lucide', t === 'light' ? 'sun' : 'moon');
    ri();
  }
}

function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const menu   = document.getElementById('navMenu');
  const scrim  = document.getElementById('navScrim');
  if (!toggle || !menu) return;

  const setMenuState = (open) => {
    menu.classList.toggle('active', open);
    toggle.classList.toggle('active', open);
    scrim?.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  toggle.addEventListener('click', () => setMenuState(!menu.classList.contains('active')));
  scrim?.addEventListener('click', () => setMenuState(false));
  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => setMenuState(false));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenuState(false); });
}

function initScrollEffects() {
  const bar      = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    document.getElementById('header')?.classList.toggle('scrolled', scrollY > 8);

    // progress bar
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar && max > 0) bar.style.width = (scrollY / max * 100) + '%';

    // active link
    let current = '';
    sections.forEach(s => {
      if (scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  document.getElementById('header')?.classList.toggle('scrolled', scrollY > 8);
}

function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
}

function initProjectFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      projectState.showAll = false;
      renderProjects(btn.dataset.filter);
    });
  });
}

function initProjectsMore() {
  document.getElementById('projectsMoreButton')?.addEventListener('click', () => {
    projectState.showAll = !projectState.showAll;
    renderProjects();
  });
}

function openModal(id) {
  const p = portfolioData?.projects?.find(x => x.id === id);
  if (!p) return;
  const overlay = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    ${p.image ? `<div style="border-radius:10px;overflow:hidden;margin-bottom:1.25rem;max-height:240px;">
      <img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;">
    </div>` : ''}
    <span class="badge-pill" style="margin-bottom:.75rem;">${p.categoryLabel}</span>
    <h2 style="font-size:1.5rem;font-weight:800;margin:0.75rem 0 0.75rem;color:var(--text-1);">${p.title}</h2>
    <p style="color:var(--text-2);font-size:.95rem;line-height:1.7;margin-bottom:1.25rem;">${p.fullDesc}</p>
    ${p.highlights ? `<div style="margin-bottom:1.25rem;">
      <p style="font-size:.85rem;font-weight:700;margin-bottom:.4rem;color:var(--text-1);">Highlights</p>
      <ul style="padding-left:1.1rem;color:var(--text-2);font-size:.88rem;line-height:1.6;">
        ${p.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>` : ''}
    <div class="project-tags" style="margin-bottom:1.5rem;">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
    ${(p.liveUrl && p.liveUrl !== '#') || (p.githubUrl && p.githubUrl !== '#') ? `
      <div style="display:flex;gap:.75rem;">
        ${p.liveUrl && p.liveUrl !== '#' ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Live Demo <i data-lucide="external-link" style="width:13px;height:13px;"></i></a>` : ''}
        ${p.githubUrl && p.githubUrl !== '#' ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub <i data-lucide="github" style="width:13px;height:13px;"></i></a>` : ''}
      </div>` : ''}`;
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  ri();
}

function initModal() {
  const overlay = document.getElementById('projectModal');
  const close   = document.getElementById('modalClose');
  const closeModal = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  close?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function initContactForm() {
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${portfolioData.personalInfo.email}?subject=${subject}&body=${body}`;
    toast('Opening your email application…');
  });
}

function toast(msg) {
  const c = document.getElementById('toastContainer');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i data-lucide="check-circle" style="color:var(--accent);width:18px;height:18px;flex-shrink:0;"></i><span>${msg}</span>`;
  c.appendChild(t);
  ri();
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; t.style.transition = '.3s ease'; setTimeout(() => t.remove(), 300); }, 4000);
}
