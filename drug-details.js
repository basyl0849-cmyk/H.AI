import { loadDrugs } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderDrugDetailsPage(container) {
  container.innerHTML = `<div class="card stat-card"><div class="skeleton" style="height:280px"></div></div>`;
  const params = new URLSearchParams(window.location.search);
  const drugId = Number(params.get('id')) || 1;

  try {
    const drugs = await loadDrugs();
    const drug = drugs.find((item) => item.id === drugId) || drugs[0];
    container.innerHTML = `
      <div class="page-shell">
        <div class="card panel-card">
          <h1 style="margin-top:0">${drug.genericName}</h1>
          <p class="muted">${drug.brandName}</p>
          <p>${drug.description}</p>
          <div class="grid grid-2">
            <div class="card stat-card">
              <div class="muted">Category</div>
              <div class="value">${drug.category}</div>
            </div>
            <div class="card stat-card">
              <div class="muted">Warnings</div>
              <div class="value">${drug.warnings.length}</div>
            </div>
          </div>
          <div class="card panel-card" style="margin-top:18px;">
            <h3>Warnings</h3>
            <ul>${drug.warnings.map((warning) => `<li>${warning}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    createToast(t('common.error'));
    container.innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
  }
}
