import { t } from '../language.js';

export function render404Page(container) {
  container.innerHTML = `
    <div class="page-shell" style="display:grid; place-items:center; min-height:70vh;">
      <div class="card panel-card" style="text-align:center; max-width:560px;">
        <h1 style="font-size:3rem; margin:0">404</h1>
        <p class="muted">The page you requested could not be found.</p>
        <a class="btn" href="./dashboard.html">Go to dashboard</a>
      </div>
    </div>
  `;
}
