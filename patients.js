import { loadPatients } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderPatientsPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
        <div>
          <h1 style="margin:0 0 4px">${t('patients.title')}</h1>
          <p class="muted" style="margin:0">${t('patients.subtitle')}</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <input class="input" id="patient-search" placeholder="${t('patients.search')}" style="min-width:240px;" />
          <a class="btn" href="./add-patient.html">${t('patients.addNew')}</a>
        </div>
      </div>
      <div class="card panel-card">
        <table class="table">
          <thead>
            <tr>
              <th>${t('patients.tableName')}</th>
              <th>${t('patients.tableAge')}</th>
              <th>${t('patients.tableGender')}</th>
              <th>${t('patients.tableConditions')}</th>
              <th>${t('patients.tableActions')}</th>
            </tr>
          </thead>
          <tbody id="patient-table-body"></tbody>
        </table>
      </div>
    </div>
  `;

  try {
    const patients = await loadPatients();
    const tableBody = container.querySelector('#patient-table-body');
    tableBody.innerHTML = patients.map((patient) => `
      <tr>
        <td><strong>${patient.fullName}</strong></td>
        <td>${patient.age}</td>
        <td>${patient.gender}</td>
        <td>${patient.conditions?.join(', ') || '—'}</td>
        <td><a class="btn secondary" href="./patient-details.html?id=${patient.id}">${t('patients.tableActions')}</a></td>
      </tr>
    `).join('');

    container.querySelector('#patient-search')?.addEventListener('input', (event) => {
      const query = event.target.value.toLowerCase();
      Array.from(tableBody.querySelectorAll('tr')).forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
      });
    });
  } catch (error) {
    container.querySelector('#patient-table-body').innerHTML = `<tr><td colspan="5">${t('common.error')}</td></tr>`;
    createToast(t('common.error'));
  }
}
