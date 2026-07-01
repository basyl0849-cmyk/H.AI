import { t } from '../language.js';
import { login } from '../auth.js';
import { createToast } from '../utils.js';

export function renderLoginPage(container) {
  container.innerHTML = `
    <div class="page-shell" style="display:grid; place-items:center; min-height:70vh;">
      <div class="card" style="width:min(520px,100%); padding:28px;">
        <div class="brand" style="margin-bottom:18px;">
          <div class="brand-badge">MG</div>
          <div>
            <div style="font-weight:700">MediGuard AI</div>
            <div class="muted">${t('auth.login')}</div>
          </div>
        </div>
        <h1 style="margin:0 0 8px; font-size:1.6rem">${t('auth.signIn')}</h1>
        <p class="muted" style="margin:0 0 24px">Secure clinical access with a premium experience.</p>
        <form id="login-form" class="form-grid" style="grid-template-columns:1fr;">
          <div>
            <label class="label" for="email">${t('auth.username')}</label>
            <input class="input" id="email" name="email" type="email" placeholder="clinician@mediguard.ai" />
          </div>
          <div>
            <label class="label" for="password">${t('auth.password')}</label>
            <input class="input" id="password" name="password" type="password" placeholder="••••••••" />
          </div>
          <div class="chip-group" style="justify-content:space-between; align-items:center;">
            <label class="checkbox-item"><input type="checkbox" /> <span>${t('auth.remember')}</span></label>
            <a href="#" class="muted">${t('auth.forgot')}</a>
          </div>
          <button class="btn" type="submit">${t('auth.signIn')}</button>
        </form>
      </div>
    </div>
  `;

  container.querySelector('#login-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    login();
    createToast(t('common.success'));
    window.location.href = './pages/dashboard.html';
  });
}
