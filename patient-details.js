import { loadPatients } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderPatientDetailsPage(container) {
  container.innerHTML = `<div class="card stat-card"><div class="skeleton" style="height:260px"></div></div>`;
  const params = new URLSearchParams(window.location.search);
  const patientId = Number(params.get('id')) || 1;

  try {
    const patients = await loadPatients();
    const patient = patients.find((item) => item.id === patientId) || patients[0];
    container.innerHTML = `
      <div class="page-shell">
        <div class="card panel-card">
          <h1 style="margin-top:0">${patient.fullName}</h1>
          <p class="muted">${t('patients.subtitle')}</p>
          <div class="grid grid-2">
            <div class="card stat-card">
              <div class="muted">Age</div>
              <div class="value">${patient.age}</div>
            </div>
            <div class="card stat-card">
              <div class="muted">Gender</div>
              <div class="value">${patient.gender}</div>
            </div>
          </div>
          <div class="grid grid-2" style="margin-top:18px;">
            <div class="card panel-card">
              <h3>Medical History</h3>
              <div class="chip-group">${patient.conditions?.map((item) => `<span class="chip" style="padding:8px 12px; background:rgba(37,99,235,0.1); border-radius:999px;">${item}</span>`).join('') || '—'}</div>
            </div>
            <div class="card panel-card">
              <h3>Allergies</h3>
              <div class="chip-group">${patient.allergies?.map((item) => `<span class="chip" style="padding:8px 12px; background:rgba(239,68,68,0.12); border-radius:999px;">${item}</span>`).join('') || '—'}</div>
            </div>
          </div>
          <div class="card panel-card" style="margin-top:18px;">
            <h3>Notes</h3>
            <p class="muted">${patient.notes || 'No notes'}</p>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    createToast(t('common.error'));
    container.innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
  }
}
