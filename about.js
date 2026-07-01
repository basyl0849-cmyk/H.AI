import { t } from '../language.js';

export function renderAboutPage(container) {
  container.innerHTML = `
    <div class="page-shell">
      <div class="card panel-card">
        <h1 style="margin-top:0">${t('about.title')}</h1>
        <p class="muted">${t('about.subtitle')}</p>
        <p>MediGuard AI is a premium, frontend-only medical intelligence experience designed to be API-ready for FastAPI workflows. It features modular architecture, responsive design, multilingual support, and a polished UI for clinical decision support.</p>
      </div>
    </div>
  `;
}
