import { renderSidebar, renderNavbar, renderFooter } from './shell.js';
import { renderLoginPage } from '../pages/login.js';
import { renderDashboardPage } from '../pages/dashboard.js';
import { renderPatientsPage } from '../pages/patients.js';
import { renderPatientDetailsPage } from '../pages/patient-details.js';
import { renderAddPatientPage } from '../pages/add-patient.js';
import { renderDrugsPage } from '../pages/drugs.js';
import { renderDrugDetailsPage } from '../pages/drug-details.js';
import { renderInteractionsPage } from '../pages/interactions.js';
import { renderReportsPage } from '../pages/reports.js';
import { renderSettingsPage } from '../pages/settings.js';
import { renderAboutPage } from '../pages/about.js';
import { render404Page } from '../pages/404.js';

export function initShell(container) {
  container.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar" id="sidebar"></aside>
      <main class="main-panel">
        <header class="topbar" id="topbar"></header>
        <section id="page-content" class="page-shell"></section>
      </main>
    </div>
    <div id="toast-root"></div>
    <div id="modal-root"></div>
  `;

  const sidebar = document.getElementById('sidebar');
  const topbar = document.getElementById('topbar');
  const content = document.getElementById('page-content');

  if (sidebar) renderSidebar(sidebar);
  if (topbar) renderNavbar(topbar);
  if (content) content.innerHTML = '<div class="card stat-card"><div class="skeleton" style="height: 240px"></div></div>';
}

export function renderPage(pageName) {
  const content = document.getElementById('page-content');
  if (!content) return;

  const pageMap = {
    login: renderLoginPage,
    dashboard: renderDashboardPage,
    patients: renderPatientsPage,
    'patient-details': renderPatientDetailsPage,
    'add-patient': renderAddPatientPage,
    drugs: renderDrugsPage,
    'drug-details': renderDrugDetailsPage,
    interactions: renderInteractionsPage,
    reports: renderReportsPage,
    settings: renderSettingsPage,
    about: renderAboutPage,
    '404': render404Page,
  };

  const renderer = pageMap[pageName] || render404Page;
  renderer(content);
  document.body.dataset.page = pageName;
}

export function mountRouter() {
  const route = window.location.pathname.split('/').pop()?.replace('.html', '') || 'login';
  const normalizedRoute = route === '' ? 'login' : route;
  renderPage(normalizedRoute);
  document.querySelectorAll('.nav-link').forEach((link) => {
    const target = link.getAttribute('href') || '';
    link.classList.toggle('active', target.includes(normalizedRoute));
  });
}
