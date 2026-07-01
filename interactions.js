import { loadDrugs, loadInteractions } from '../api.js';
import { t } from '../language.js';
import { createToast } from '../utils.js';

export async function renderInteractionsPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:16px;">
        <h1 style="margin:0 0 4px">${t('interactions.title')}</h1>
        <p class="muted" style="margin:0">${t('interactions.subtitle')}</p>
      </div>
      <div class="card panel-card" style="margin-bottom:16px;">
        <div id="drug-selector" class="checkbox-group"></div>
        <button class="btn" id="check-interactions" style="margin-top:14px">${t('interactions.check')}</button>
      </div>
      <div id="interaction-results" class="grid grid-2"></div>
    </div>
  `;

  try {
    const [drugs, interactions] = await Promise.all([loadDrugs(), loadInteractions()]);
    const selector = container.querySelector('#drug-selector');
    selector.innerHTML = drugs.map((drug) => `
      <label class="checkbox-item"><input type="checkbox" value="${drug.genericName}" /> <span>${drug.genericName}</span></label>
    `).join('');

    container.querySelector('#check-interactions')?.addEventListener('click', () => {
      const selected = Array.from(container.querySelectorAll('#drug-selector input:checked')).map((input) => input.value);
      const matching = interactions.filter((interaction) => interaction.drugs.some((drug) => selected.includes(drug)));
      const results = container.querySelector('#interaction-results');
      results.innerHTML = matching.length
        ? matching.map((interaction) => `
          <article class="card stat-card">
            <div class="chip" style="display:inline-block; margin-bottom:8px; padding:8px 10px; border-radius:999px; background:rgba(239,68,68,0.14);">${interaction.severity}</div>
            <h3 style="margin:0 0 8px">${interaction.drugs.join(' + ')}</h3>
            <p><strong>Clinical Effect:</strong> ${interaction.clinicalEffect}</p>
            <p><strong>Recommendation:</strong> ${interaction.recommendation}</p>
            <p><strong>Warning:</strong> ${interaction.warning}</p>
            <p><strong>Overall Risk:</strong> ${interaction.overallRisk}</p>
          </article>
        `).join('')
        : '<div class="card stat-card">No interactions found for the selected medications.</div>';
    });
  } catch (error) {
    container.querySelector('#interaction-results').innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
    createToast(t('common.error'));
  }
}
