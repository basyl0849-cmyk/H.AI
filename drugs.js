import { loadDrugs } from '../api.js';
import { t } from '../language.js';
import { createToast, formatDate } from '../utils.js';
import { validateDrugSearch } from '../validation.js';

export async function renderDrugsPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:16px;">
        <h1 style="margin:0 0 4px">${t('drugs.title')}</h1>
        <p class="muted" style="margin:0">${t('drugs.subtitle')}</p>
      </div>
      <div class="card panel-card" style="margin-bottom:16px;">
        <input class="input" id="drug-search" placeholder="${t('drugs.search')}" />
      </div>
      <div class="grid grid-3" id="drug-results"></div>
    </div>
  `;

  try {
    const drugs = await loadDrugs();
    const results = container.querySelector('#drug-results');
    const search = container.querySelector('#drug-search');

    function renderItems(items) {
      results.innerHTML = items.map((drug) => `
        <article class="card stat-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <h3 style="margin:0">${drug.genericName}</h3>
            <span class="chip" style="padding:8px 10px; border-radius:999px; background:rgba(37,99,235,0.12);">${drug.category}</span>
          </div>
          <p class="muted">${drug.brandName}</p>
          <p>${drug.description}</p>
          <div class="chip-group">${drug.warnings.slice(0,2).map((warning) => `<span class="chip" style="padding:8px 10px; border-radius:999px;">${warning}</span>`).join('')}</div>
          <a class="btn secondary" href="./drug-details.html?id=${drug.id}" style="margin-top:12px; display:inline-block">View Details</a>
        </article>
      `).join('');
    }

    renderItems(drugs);
    search.addEventListener('input', (event) => {
      const query = event.target.value.toLowerCase();
      if (!validateDrugSearch(query)) {
        renderItems(drugs);
        return;
      }
      const filtered = drugs.filter((drug) => `${drug.genericName} ${drug.brandName}`.toLowerCase().includes(query));
      renderItems(filtered);
    });
  } catch (error) {
    container.querySelector('#drug-results').innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
    createToast(t('common.error'));
  }
}
