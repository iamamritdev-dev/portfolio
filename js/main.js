/**
 * Amrit's Portfolio — Main Controller
 * Vanilla JavaScript only. Content comes from js/data.js.
 */

document.addEventListener('DOMContentLoaded', () => {
  refreshIcons();

  renderSkills();
  renderProjects('all');
  renderContactLinks();
  renderContactSocials();

  initTheme();
  initMobileNav();
  initScrollEffects();
  initPointerSpotlight();
  initCustomCursor();
  initCardTilt();
  initReveal();
  initProjectFilters();
  initProjectsMore();
  initModal();
  initContactForm();
});

const projectState = { activeFilter: 'all', showAll: false };
const revealedElements = new WeakSet();

/* ── SMALL HELPERS ── */

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function hasUrl(value) {
  return Boolean(value) && value !== '#';
}

// Small inline brand icons keep the social section dependency-free.
function brandIcon(name) {
  const paths = {
    envelope: '<path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2.4v9.6h18V7.4l-9 6.2-9-6.2Z"/>',
    github: '<path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.48-1.34-5.48-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.82 5.64-5.5 5.94.43.38.82 1.11.82 2.24 0 1.62-.02 2.93-.02 3.33 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z"/>',
    facebook: '<path d="M13.5 21v-8h2.7l.4-3.1H13.5V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.05 1.47-4.05 4.16V9.9H7.5v3.1h2.73V21h3.27Z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.43.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.42-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.17-.43-.37-1.06-.42-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.17 1.06-.37 2.23-.42C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.16 0-3.5.01-4.73.07-1.14.05-1.76.24-2.17.4-.55.21-.94.46-1.35.87-.41.41-.66.8-.87 1.35-.16.41-.35 1.03-.4 2.17C2.41 8.5 2.4 8.84 2.4 12s.01 3.5.07 4.73c.05 1.14.24 1.76.4 2.17.21.55.46.94.87 1.35.41.41.8.66 1.35.87.41.16 1.03.35 2.17.4 1.23.06 1.57.07 4.73.07s3.5-.01 4.73-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.46 1.35-.87.41-.41.66-.8.87-1.35.16-.41.35-1.03.4-2.17.06-1.23.07-1.57.07-4.73s-.01-3.5-.07-4.73c-.05-1.14-.24-1.76-.4-2.17-.21-.55-.46-.94-.87-1.35-.41-.41-.8-.66-1.35-.87-.41-.16-1.03-.35-2.17-.4C15.5 4.01 15.16 4 12 4Zm0 3.05a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9Zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3Zm5.15-2.05a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/>',
    linkedin: '<path d="M20.45 2H3.55C2.7 2 2 2.69 2 3.54v16.92c0 .85.7 1.54 1.55 1.54h16.9c.85 0 1.55-.69 1.55-1.54V3.54c0-.85-.7-1.54-1.55-1.54ZM8.06 18.75H4.9V9.2h3.16v9.55ZM6.48 7.8a1.83 1.83 0 1 1 0-3.66 1.83 1.83 0 0 1 0 3.66Zm12.27 10.95h-3.15v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.1V9.2h3.03v1.3h.04c.42-.8 1.45-1.64 2.99-1.64 3.2 0 3.79 2.1 3.79 4.84v5.05Z"/>'
  };

  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paths[name] || paths.envelope}</svg>`;
}

// Inline brand-style SVG icons keep the skills dependency-free.
const techMarks = {
  html: {
    svg: '<svg viewBox="0 0 24 24"><path d="M3 2.5h18l-1.6 16L12 21.8 4.6 18.5 3 2.5Z" fill="currentColor"/><path d="M7.2 6.4h9.6l-.45 4.6H9.7l-.3 2.85h5.9l-.45 4.05-2.85.95-2.85-.95-.4-3.8" fill="none" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    color: '#e34f26', bg: 'rgba(227, 79, 38, 0.14)'
  },
  css: {
    svg: '<svg viewBox="0 0 24 24"><path d="M3 2.5h18l-1.6 16L12 21.8 4.6 18.5 3 2.5Z" fill="currentColor"/><path d="M16.7 6.5H8.1l.4 4.6h7.2l-.5 4.4-3.2 1-3.1-1-.4-3.5h-2l.6 5 4.9 1.5 5-1.5.8-8.5H9.7l-.3-2.5h7.3v-1Z" fill="#fff"/></svg>',
    color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.14)'
  },
  javascript: {
    svg: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2.5" fill="currentColor"/><text x="12" y="16.4" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Arial, sans-serif" fill="#0b0d12">JS</text></svg>',
    color: '#f7df1e', bg: 'rgba(247, 223, 30, 0.12)'
  },
  typescript: {
    svg: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2.5" fill="currentColor"/><text x="12" y="16.4" text-anchor="middle" font-size="9" font-weight="800" font-family="Arial, sans-serif" fill="#fff">TS</text></svg>',
    color: '#5aa9f7', bg: 'rgba(49, 120, 198, 0.16)'
  },
  react: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15"><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    color: '#61dafb', bg: 'rgba(97, 218, 251, 0.12)'
  },
  'next.js': {
    svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#080b12"/><text x="12" y="16.5" text-anchor="middle" font-size="10" font-weight="800" font-family="Arial, sans-serif" fill="#fff">N</text></svg>',
    color: '#f4f4f5', bg: 'rgba(244, 244, 245, 0.1)'
  },
  'tailwind css': {
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 6.2c-2.9 0-4.7 1.45-5.4 4.35 1.1-1.42 2.4-1.93 3.8-1.52.81.25 1.42.97 2.23 1.73 1.18 1.09 2.68 2.39 5.47 2.39 2.9 0 4.7-1.45 5.4-4.35-1.1 1.42-2.4 1.93-3.8 1.52-.81-.25-1.42-.97-2.23-1.73-1.18-1.09-2.68-2.39-5.47-2.39ZM6.6 13.1c-2.9 0-4.7 1.45-5.4 4.35 1.1-1.42 2.4-1.93 3.8-1.52.81.25 1.42.97 2.23 1.73 1.18 1.09 2.68 2.39 5.47 2.39 2.9 0 4.7-1.45 5.4-4.35-1.1 1.42-2.4 1.93-3.8 1.52-.81-.25-1.42-.97-2.23-1.73-1.18-1.09-2.68-2.39-5.47-2.39Z"/></svg>',
    color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.13)'
  },
  python: {
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.8 2c-4.3 0-4.1 1.9-4.1 1.9v4h4.4v.9H6.1S2 8.5 2 15.1s3.4 6.5 3.4 6.5h2.2v-3.4s-.2-3.2 3-3.2h4.3s3 .05 3-3V6.2S19 2 11.8 2Zm-2.2 2.4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/><path d="M12.2 22c4.3 0 4.1-1.9 4.1-1.9v-4h-4.4v-.9h6s4.1.3 4.1-6.3-3.4-6.5-3.4-6.5h-2.2v3.4s.2 3.2-3 3.2H9.5s-3-.05-3 3v5.9S5 22 12.2 22Zm2.2-2.4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>',
    color: '#f7c63d', bg: 'rgba(247, 198, 61, 0.12)'
  },
  dart: {
    svg: '<svg viewBox="0 0 24 24"><path d="M12 2 3.5 10.5 12 22l8.5-11.5L12 2Z" fill="currentColor"/><path d="M12 2 3.5 10.5H12V2Z" fill="#fff" opacity=".35"/></svg>',
    color: '#40c4ff', bg: 'rgba(64, 196, 255, 0.13)'
  },
  c: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.2 9a4.2 4.2 0 1 0 0 6" stroke-linecap="round"/></svg>',
    color: '#f68b33', bg: 'rgba(246, 139, 51, 0.13)'
  },
  claude: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 2.5v7M12 14.5v7M2.5 12h7M14.5 12h7M5.3 5.3l5 5M13.7 13.7l5 5M18.7 5.3l-5 5M10.3 13.7l-5 5"/></svg>',
    color: '#d97757', bg: 'rgba(217, 119, 87, 0.12)'
  },
  gemini: {
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.8c.65 5.4 4.8 9.55 10.2 10.2C16.8 12.65 12.65 16.8 12 22.2 11.35 16.8 7.2 12.65 1.8 12 7.2 11.35 11.35 7.2 12 1.8Z"/></svg>',
    color: '#8ab4f8', bg: 'rgba(138, 180, 248, 0.12)'
  },
  chatgpt: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4"/><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4" transform="rotate(120 12 12)"/><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4" transform="rotate(180 12 12)"/><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4" transform="rotate(240 12 12)"/><ellipse cx="12" cy="6.7" rx="2.1" ry="4.4" transform="rotate(300 12 12)"/></svg>',
    color: '#10a37f', bg: 'rgba(16, 163, 127, 0.12)'
  },
  opencode: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.5" width="19" height="17" rx="3"/><path d="m6.5 9 3 3-3 3M12 15h5"/></svg>',
    color: '#9b8cff', bg: 'rgba(155, 140, 255, 0.12)'
  },
  'prompt engineering': {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 4H7a3 3 0 0 0-3 3v2m10-5h2a3 3 0 0 1 3 3v2M9 20H7a3 3 0 0 1-3-3v-2m10 5h2a3 3 0 0 0 3-3v-2"/><path d="m12 8 1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2L12 8Z"/></svg>',
    color: '#f0a94a', bg: 'rgba(240, 169, 74, 0.12)'
  },
  networking: {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M10.8 7 6.2 15.8M13.2 7l4.6 8.8M7.4 18h9.2"/></svg>',
    color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)'
  },
  'cs basics': {
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5V6m6-3.5V6M9 18v3.5m6-3.5v3.5M2.5 9H6m-3.5 6H6M18 9h3.5M18 15h3.5"/></svg>',
    color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.12)'
  }
};

function techIcon(name) {
  const key = String(name).toLowerCase();
  const mark = techMarks[key];

  if (mark) {
    const content = mark.svg || `<span>${escapeHtml(mark.text)}</span>`;
    return `<span class="skill-chip-mark" style="--mark-color:${mark.color};--mark-bg:${mark.bg}" aria-hidden="true">${content}</span>`;
  }

  const initials = String(name)
    .split(/\s+/)
    .map(word => word.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return `<span class="skill-chip-mark" aria-hidden="true"><span>${escapeHtml(initials)}</span></span>`;
}

/* ── RENDERERS ── */

function renderSkills() {
  const el = document.getElementById('skillsGrid');
  const skills = portfolioData?.skills;
  if (!el || !skills) return;

  el.innerHTML = skills.map(category => {
    const items = Array.isArray(category.items) ? category.items : [];

    return `
      <article class="skill-card reveal">
        <div class="skill-card-head">
          <span class="skill-icon"><i data-lucide="${escapeHtml(category.icon || 'sparkles')}"></i></span>
          <h3 class="skill-cat-title">${escapeHtml(category.category)}</h3>
          <span class="skill-count">${items.length}</span>
        </div>
        <p class="skill-cat-desc">${escapeHtml(category.description)}</p>
        <ul class="skill-list">
          ${items.map(item => `
            <li class="skill-chip">
              ${techIcon(item)}
              <span>${escapeHtml(item)}</span>
            </li>`).join('')}
        </ul>
      </article>`;
  }).join('');

  refreshIcons();
  observeReveals();
}

function projectMatchesFilter(project, filter) {
  if (filter === 'all') return true;
  const categories = project.categories || [project.category];
  return categories.includes(filter);
}

function projectPreview(project) {
  if (project.image) {
    return `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy" decoding="async">`;
  }

  if (project.visual === 'gpa') {
    return `
      <div class="project-visual project-visual-gpa" aria-hidden="true">
        <div class="visual-window">
          <div class="visual-window-bar"><span></span><span></span><span></span></div>
          <div class="visual-gpa-row"><span>Mathematics</span><strong>A</strong></div>
          <div class="visual-gpa-row"><span>Physics</span><strong>A-</strong></div>
          <div class="visual-gpa-row"><span>Chemistry</span><strong>B+</strong></div>
          <div class="visual-gpa-total"><span>Estimated GPA</span><strong>3.67</strong></div>
        </div>
      </div>`;
  }

  if (project.visual === 'games') {
    return `
      <div class="project-visual project-visual-games" aria-hidden="true">
        <div class="visual-game-top"><span>MINI GAMES</span><strong>Score&nbsp; 120</strong></div>
        <div class="visual-game-grid">${Array(9).fill('<span></span>').join('')}</div>
        <div class="visual-game-actions"><span>Play</span><span>Reset</span></div>
      </div>`;
  }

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
}

function renderProjects(filter = projectState.activeFilter) {
  const el = document.getElementById('projectsGrid');
  const projects = portfolioData?.projects;
  if (!el || !projects) return;

  projectState.activeFilter = filter;
  const filtered = projects.filter(project => projectMatchesFilter(project, filter));
  const list = filter === 'all' && !projectState.showAll ? filtered.slice(0, 3) : filtered;

  updateProjectsMore(filtered.length, filter);

  if (!list.length) {
    el.innerHTML = `<p class="projects-empty">No projects in this category yet.</p>`;
    return;
  }

  el.innerHTML = list.map(project => {
    const featured = project.featured ? ' project-card--featured' : '';
    const liveLabel = project.liveLabel || 'Live Demo';

    return `
      <article class="project-card reveal${featured}" data-project="${escapeHtml(project.id)}">
        <div class="project-thumb">
          ${projectPreview(project)}
          <span class="project-cat-badge">${escapeHtml(project.categoryLabel)}</span>
          ${project.featured ? '<span class="project-featured-badge"><i data-lucide="sparkles"></i> Featured</span>' : ''}
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.shortDesc)}</p>
          <ul class="project-tags">
            ${project.technologies.map(tech => `<li class="tech-tag">${escapeHtml(tech)}</li>`).join('')}
          </ul>
          <div class="project-actions">
            ${hasUrl(project.liveUrl)
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(liveLabel)} <i data-lucide="arrow-up-right"></i></a>`
              : '<span class="project-live-unavailable"><i data-lucide="clock-3"></i> Live demo soon</span>'}
            <button type="button" class="btn btn-outline btn-sm" data-project-details="${escapeHtml(project.id)}">View details</button>
            ${hasUrl(project.githubUrl)
              ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub <i data-lucide="github"></i></a>`
              : ''}
          </div>
        </div>
      </article>`;
  }).join('');

  refreshIcons();
  observeReveals();
}

function updateProjectsMore(total, filter) {
  const wrap = document.getElementById('projectsMore');
  const button = document.getElementById('projectsMoreButton');
  if (!wrap || !button) return;

  const canToggle = filter === 'all' && total > 3;
  wrap.hidden = !canToggle;
  if (!canToggle) return;

  button.setAttribute('aria-expanded', String(projectState.showAll));
  button.innerHTML = projectState.showAll
    ? 'Show fewer projects <i data-lucide="chevron-up"></i>'
    : 'View all projects <i data-lucide="chevron-down"></i>';
  refreshIcons();
}

function renderContactLinks() {
  const el = document.getElementById('contactLinks');
  const links = portfolioData?.socials;
  if (!el || !links) return;

  el.innerHTML = links.map(link => {
    const external = link.url?.startsWith('http');
    return `
      <a href="${escapeHtml(link.url)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-link-item">
        <span class="contact-link-icon">${brandIcon(link.icon || 'envelope')}</span>
        <span>
          <span class="contact-link-label">${escapeHtml(link.platform)}</span>
          <span class="contact-link-val">${escapeHtml(link.label)}</span>
        </span>
      </a>`;
  }).join('');
}

function renderContactSocials() {
  const el = document.getElementById('contactSocials');
  const profiles = portfolioData?.socialProfiles;
  if (!el || !profiles) return;

  const visibleProfiles = profiles.filter(profile => profile.visible || profile.url);
  el.innerHTML = visibleProfiles.map(profile => {
    const platform = profile.platform.toLowerCase();
    const icon = `${brandIcon(profile.icon || 'envelope')}<span>${escapeHtml(profile.platform)}</span>`;

    return hasUrl(profile.url)
      ? `<a href="${escapeHtml(profile.url)}" target="_blank" rel="noopener noreferrer" class="contact-social-link" data-platform="${escapeHtml(platform)}" aria-label="Visit my ${escapeHtml(profile.platform)} profile">${icon}</a>`
      : `<span class="contact-social-link contact-social-pending" data-platform="${escapeHtml(platform)}" aria-disabled="true" aria-label="${escapeHtml(profile.platform)} profile link will be added soon">${icon}</span>`;
  }).join('');
}

/* ── ANIMATIONS ── */

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  : null;

function observeReveals() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    if (revealedElements.has(el)) return;
    revealedElements.add(el);

    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add('visible');
    }
  });
}

function initReveal() {
  observeReveals();
}

/* ── INTERACTIONS ── */

function initTheme() {
  const button = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const root = document.documentElement;
  let saved = null;
  try {
    saved = localStorage.getItem('amrit-theme');
  } catch (error) { /* Storage may be unavailable in private browsing. */ }
  let theme = saved === 'light' || saved === 'dark' ? saved : 'dark';

  function apply(next, persist = false) {
    theme = next;
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem('amrit-theme', theme);
      } catch (error) { /* Theme still works for this page view. */ }
    }

    if (icon) icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    if (button) {
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    refreshIcons();
  }

  apply(theme);
  button?.addEventListener('click', () => apply(theme === 'dark' ? 'light' : 'dark', true));
}

function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('navMenu');
  const scrim = document.getElementById('navScrim');
  if (!toggle || !menu) return;

  function setMenuState(open) {
    menu.classList.toggle('active', open);
    toggle.classList.toggle('active', open);
    scrim?.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setMenuState(!menu.classList.contains('active')));
  scrim?.addEventListener('click', () => setMenuState(false));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenuState(false);
  });
  const desktop = window.matchMedia('(min-width: 769px)');
  const closeOnDesktop = event => {
    if (event.matches) setMenuState(false);
  };
  if (desktop.addEventListener) {
    desktop.addEventListener('change', closeOnDesktop);
  } else {
    desktop.addListener(closeOnDesktop);
  }
}

function initScrollEffects() {
  const bar = document.getElementById('scrollProgress');
  const header = document.getElementById('header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  let ticking = false;

  function updateScrollState() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    header?.classList.toggle('scrolled', scrollTop > 8);

    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? `${(scrollTop / max) * 100}%` : '0%';
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollState);
  }, { passive: true });

  updateScrollState();

  function setActiveLink(id) {
    navLinks.forEach(link => {
      link.classList.toggle('active', (link.getAttribute('href') || '').endsWith(`#${id}`));
    });
  }

  const sectionIds = [...new Set(navLinks
    .map(link => (link.getAttribute('href') || '').split('#')[1])
    .filter(Boolean))];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  if (!sections.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }
}

function canUsePointerEffects() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

// A soft spotlight follows the pointer on desktop without scrolling listeners.
function initPointerSpotlight() {
  if (!canUsePointerEffects()) return;
  const hero = document.querySelector('.hero');
  if (!hero) return;

  let frame = null;
  let next = null;

  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (frame) return;

    frame = requestAnimationFrame(() => {
      hero.style.setProperty('--spot-x', `${next.x}px`);
      hero.style.setProperty('--spot-y', `${next.y}px`);
      frame = null;
    });
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--spot-x', '50%');
    hero.style.setProperty('--spot-y', '20%');
  });
}

// A two-part cursor: a responsive dot and a slower ring that reacts on hover.
function initCustomCursor() {
  if (!canUsePointerEffects()) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  const interactiveSelector = [
    'a', 'button', 'input', 'textarea', 'select', 'summary',
    '[role="button"]', '.project-card', '.skill-chip'
  ].join(',');

  const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const dotPos = { ...target };
  const ringPos = { ...target };
  let frame = null;
  let visible = false;

  function draw() {
    dotPos.x += (target.x - dotPos.x) * 0.55;
    dotPos.y += (target.y - dotPos.y) * 0.55;
    ringPos.x += (target.x - ringPos.x) * 0.22;
    ringPos.y += (target.y - ringPos.y) * 0.22;

    dot.style.transform =
      `translate3d(${dotPos.x.toFixed(1)}px, ${dotPos.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    ring.style.transform =
      `translate3d(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px, 0) translate(-50%, -50%)`;

    const settling = Math.abs(target.x - ringPos.x) > 0.1 ||
      Math.abs(target.y - ringPos.y) > 0.1;
    frame = settling ? requestAnimationFrame(draw) : null;
  }

  function requestDraw() {
    if (frame === null) frame = requestAnimationFrame(draw);
  }

  function show() {
    if (visible) return;
    visible = true;
    document.body.classList.add('has-custom-cursor', 'cursor-visible');
    requestDraw();
  }

  function hide() {
    if (!visible) return;
    visible = false;
    document.body.classList.remove(
      'cursor-visible', 'cursor-hover', 'cursor-pressed', 'cursor-over-media'
    );
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    show();

    target.x = event.clientX;
    target.y = event.clientY;
    document.body.classList.toggle(
      'cursor-hover',
      Boolean(event.target.closest?.(interactiveSelector))
    );
    document.body.classList.toggle(
      'cursor-over-media',
      Boolean(event.target.closest?.('.project-thumb, img'))
    );
    requestDraw();
  }, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') return;
    document.body.classList.add('cursor-pressed');
  });

  window.addEventListener('pointerup', () => {
    document.body.classList.remove('cursor-pressed');
  });

  document.addEventListener('pointerout', event => {
    if (!event.relatedTarget) hide();
  });

  window.addEventListener('blur', hide);
}

// Subtle card tilt, delegated so re-rendered project cards keep the effect.
function initCardTilt() {
  if (!canUsePointerEffects()) return;
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  let activeCard = null;
  let frame = null;
  let next = null;

  function reset(card) {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  }

  grid.addEventListener('pointermove', event => {
    const card = event.target.closest?.('.project-card');
    if (!card) return;
    if (activeCard && activeCard !== card) reset(activeCard);

    activeCard = card;
    next = { x: event.clientX, y: event.clientY };
    if (frame) return;

    frame = requestAnimationFrame(() => {
      if (!activeCard) {
        frame = null;
        return;
      }

      const bounds = activeCard.getBoundingClientRect();
      const x = (next.x - bounds.left) / bounds.width - 0.5;
      const y = (next.y - bounds.top) / bounds.height - 0.5;
      activeCard.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
      activeCard.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
      frame = null;
    });
  }, { passive: true });

  grid.addEventListener('pointerleave', () => {
    if (activeCard) reset(activeCard);
    activeCard = null;
  });
}

function initProjectFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  if (!buttons.length) return;

  buttons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    button.addEventListener('click', () => {
      buttons.forEach(other => {
        const active = other === button;
        other.classList.toggle('active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      projectState.showAll = false;
      renderProjects(button.dataset.filter);
    });
  });
}

function initProjectsMore() {
  const button = document.getElementById('projectsMoreButton');
  button?.addEventListener('click', () => {
    projectState.showAll = !projectState.showAll;
    renderProjects();
  });
}

/* ── PROJECT MODAL ── */

let lastFocusedElement = null;

function openModal(id) {
  const project = portfolioData?.projects?.find(item => item.id === id);
  const overlay = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');
  if (!project || !overlay || !content) return;

  lastFocusedElement = document.activeElement;

  content.innerHTML = `
    ${project.image ? `<div class="modal-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy" decoding="async"></div>` : ''}
    <span class="modal-badge">${escapeHtml(project.categoryLabel)}</span>
    <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
    <p class="modal-desc">${escapeHtml(project.fullDesc)}</p>
    ${project.highlights ? `
      <div class="modal-highlights">
        <h3>Highlights</h3>
        <ul>${project.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>` : ''}
    <ul class="project-tags modal-tags">
      ${project.technologies.map(tech => `<li class="tech-tag">${escapeHtml(tech)}</li>`).join('')}
    </ul>
    <div class="modal-actions">
      ${hasUrl(project.liveUrl)
        ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(project.liveLabel || 'Live Demo')} <i data-lucide="arrow-up-right"></i></a>`
        : ''}
      ${hasUrl(project.githubUrl)
        ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub <i data-lucide="github"></i></a>`
        : ''}
    </div>`;

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  refreshIcons();
  document.getElementById('modalClose')?.focus();
}

function closeModal() {
  const overlay = document.getElementById('projectModal');
  if (!overlay || !overlay.classList.contains('active')) return;

  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  lastFocusedElement?.focus?.();
}

function initModal() {
  const overlay = document.getElementById('projectModal');
  const closeButton = document.getElementById('modalClose');
  const projectsGrid = document.getElementById('projectsGrid');

  projectsGrid?.addEventListener('click', event => {
    const button = event.target.closest('[data-project-details]');
    if (button) openModal(button.dataset.projectDetails);
  });

  closeButton?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', event => {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();

    if (event.key === 'Tab' && overlay?.classList.contains('active')) {
      const focusable = Array.from(overlay.querySelectorAll('a[href], button:not([disabled])'));
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ── CONTACT FORM ── */

function initContactForm() {
  document.getElementById('contactForm')?.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${portfolioData.personalInfo.email}?subject=${subject}&body=${body}`;
    toast('Opening your email application…');
  });
}

function toast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const element = document.createElement('div');
  element.className = 'toast';
  element.innerHTML = `<i data-lucide="check-circle"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(element);
  refreshIcons();

  window.setTimeout(() => {
    element.classList.add('toast--out');
    window.setTimeout(() => element.remove(), 300);
  }, 4000);
}
