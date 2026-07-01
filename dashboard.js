import { loadPatients, loadDrugs, loadReports } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderDashboardPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:18px; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="margin:0 0 4px">${t('dashboard.title')}</h1>
          <p class="muted" style="margin:0">${t('dashboard.subtitle')}</p>
        </div>
        <button class="btn" id="refresh-dashboard">Refresh</button>
      </div>
      <div class="grid grid-4" id="stats-grid"></div>
      <div class="grid grid-2" style="grid-template-columns:1.4fr 0.9fr; margin-top:18px;">
        <div class="card panel-card">
          <h3 style="margin-top:0">${t('dashboard.recentActivity')}</h3>
          <div id="activity-list"></div>
        </div>
        <div class="card panel-card">
          <h3 style="margin-top:0">${t('dashboard.quickActions')}</h3>
          <div class="grid" style="gap:10px">
            <a class="btn secondary" href="./add-patient.html">+ ${t('patients.addNew')}</a>
            <a class="btn secondary" href="./drugs.html">🔎 ${t('nav.drugs')}</a>
            <a class="btn secondary" href="./interactions.html">⚕ ${t('nav.interactions')}</a>
            <a class="btn secondary" href="./reports.html">🧾 ${t('nav.reports')}</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const statsGrid = container.querySelector('#stats-grid');
  const activityList = container.querySelector('#activity-list');

  try {
    const [patients, drugs, reports] = await Promise.all([loadPatients(), loadDrugs(), loadReports()]);

    const stats = [
      { label: t('dashboard.totalPatients'), value: patients.length, trend: '+6%' },
      { label: t('dashboard.totalDrugs'), value: drugs.length, trend: '+3%' },
      { label: t('dashboard.reports'), value: reports.length, trend: '+12%' },
      { label: t('dashboard.stats'), value: '94%', trend: 'Excellent' },
    ];

    statsGrid.innerHTML = stats.map((item) => `
      <div class="card stat-card">
        <div class="muted">${item.label}</div>
        <div class="value">${item.value}</div>
        <div class="muted" style="font-size:0.9rem">${item.trend}</div>
      </div>
    `).join('');

    activityList.innerHTML = [
      { title: 'New patient record added', time: '10 min ago' },
      { title: 'Interaction review completed', time: '37 min ago' },
      { title: 'Report exported', time: '1 hr ago' },
    ].map((item) => `
      <div class="card" style="padding:12px 14px; margin-bottom:10px;">
        <div style="font-weight:600">${item.title}</div>
        <div class="muted" style="font-size:0.9rem">${item.time}</div>
      </div>
    `).join('');
  } catch (error) {
    statsGrid.innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
    createToast(t('common.error'));
  }

  container.querySelector('#refresh-dashboard')?.addEventListener('click', () => renderDashboardPage(container));
}
