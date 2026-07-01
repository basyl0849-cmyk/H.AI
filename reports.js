import { loadReports } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderReportsPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <div>
          <h1 style="margin:0 0 4px">${t('reports.title')}</h1>
          <p class="muted" style="margin:0">${t('reports.subtitle')}</p>
        </div>
        <div class="topbar-actions">
          <button class="btn secondary" id="print-report">${t('reports.print')}</button>
          <button class="btn" id="export-report">${t('reports.export')}</button>
        </div>
      </div>
      <div class="card panel-card" id="report-root"></div>
    </div>
  `;

  try {
    const reports = await loadReports();
    const report = reports[0];
    container.querySelector('#report-root').innerHTML = `
      <div style="display:grid; gap:16px;">
        <h2 style="margin:0">Patient Report</h2>
        <div class="card stat-card">
          <div class="muted">Patient Information</div>
          <div class="value">${report.patientName}</div>
          <div class="muted">Risk Level: ${report.riskLevel}</div>
        </div>
        <div class="card stat-card">
          <div class="muted">Medication List</div>
          <ul>${report.medications.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div class="card stat-card">
          <div class="muted">Warnings</div>
          <ul>${report.warnings.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div class="card stat-card">
          <div class="muted">Recommendations</div>
          <ul>${report.recommendations.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  } catch (error) {
    container.querySelector('#report-root').innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
    createToast(t('common.error'));
  }

  container.querySelector('#print-report')?.addEventListener('click', () => window.print());
  container.querySelector('#export-report')?.addEventListener('click', () => createToast('Export ready for API integration'));
}
