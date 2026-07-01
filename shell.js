import { t } from '../language.js';
import { getCurrentTheme, toggleTheme } from '../theme.js';
import { getCurrentLanguage, setLanguage } from '../language.js';
import { logout } from '../auth.js';

export function renderSidebar(container) {
  const links = [
    { key: 'dashboard', href: '../pages/dashboard.html', icon: '◉' },
    { key: 'patients', href: '../pages/patients.html', icon: '◌' },
    { key: 'addPatient', href: '../pages/add-patient.html', icon: '＋' },
    { key: 'drugs', href: '../pages/drugs.html', icon: '✚' },
    { key: 'interactions', href: '../pages/interactions.html', icon: '⚕' },
    { key: 'reports', href: '../pages/reports.html', icon: '▣' },
    { key: 'settings', href: '../pages/settings.html', icon: '⚙' },
    { key: 'about', href: '../pages/about.html', icon: '◍' },
  ];

  container.innerHTML = `
    <div class="brand">
      <div class="brand-badge">MG</div>
      <div>
        <div style="font-weight:700">MediGuard AI</div>
        <div class="muted" style="font-size:0.9rem">${t('sidebar.subtitle')}</div>
      </div>
    </div>
    <nav aria-label="Primary navigation">
      ${links.map((link) => `<a class="nav-link" href="${link.href}"><span>${link.icon}</span><span>${t(`nav.${link.key}`)}</a>`).join('')}
    </nav>
    <div class="card stat-card" style="margin-top:auto">
      <div class="muted" style="font-size:0.9rem">${t('sidebar.hint')}</div>
      <button class="btn secondary" style="margin-top:12px; width:100%" id="logout-btn">${t('auth.logout')}</button>
    </div>
  `;

  container.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = link.getAttribute('href');
      window.location.href = target;
    });
  });

  container.querySelector('#logout-btn')?.addEventListener('click', () => {
    logout();
    window.location.href = '../index.html';
  });
}

export function renderNavbar(container) {
  const currentTheme = getCurrentTheme();
  const currentLang = getCurrentLanguage();
  container.innerHTML = `
    <div>
      <h2 style="margin:0; font-size:1.1rem">${t('topbar.greeting')}</h2>
      <div class="muted">${t('topbar.subtitle')}</div>
    </div>
    <div class="topbar-actions">
      <button class="icon-btn btn secondary" id="theme-toggle" aria-label="Toggle theme">${currentTheme === 'dark' ? '☀' : '☾'}</button>
      <button class="icon-btn btn secondary" id="lang-toggle" aria-label="Switch language">${currentLang === 'ar' ? 'EN' : 'AR'}</button>
      <button class="btn" id="new-patient-btn">${t('actions.newPatient')}</button>
    </div>
  `;

  container.querySelector('#theme-toggle')?.addEventListener('click', toggleTheme);
  container.querySelector('#lang-toggle')?.addEventListener('click', () => {
    const next = getCurrentLanguage() === 'en' ? 'ar' : 'en';
    setLanguage(next);
    window.location.reload();
  });

  container.querySelector('#new-patient-btn')?.addEventListener('click', () => {
    window.location.href = '../pages/add-patient.html';
  });
}

export function renderFooter(container) {
  container.innerHTML = `<footer class="card stat-card" style="margin-top:20px">${t('footer.text')}</footer>`;
}
