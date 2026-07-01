import { initShell, renderPage, mountRouter } from './components/router.js';
import { renderLoginPage } from './pages/login.js';
import { loadTranslations, getCurrentLanguage, t, initLanguage } from './language.js';
import { initTheme, applyTheme } from './theme.js';
import { initStorage } from './storage.js';
import { initAuth, isAuthenticated, logout } from './auth.js';

const appShell = document.getElementById('app-shell');

async function boot() {
  if (!appShell) return;

  initStorage();
  initTheme();
  initLanguage();
  initAuth();

  await loadTranslations();
  applyTheme();

  const pathName = window.location.pathname;
  const route = pathName.split('/').pop()?.replace('.html', '') || 'login';
  const normalizedRoute = route === '' ? 'login' : route;
  const isLoginPage = pathName === '/' || pathName.endsWith('/index.html');

  if (isLoginPage || normalizedRoute === 'login') {
    appShell.innerHTML = '';
    renderLoginPage(appShell);
    return;
  }

  if (!isAuthenticated()) {
    appShell.innerHTML = '';
    renderLoginPage(appShell);
    return;
  }

  initShell(appShell);
  renderPage(normalizedRoute);
  mountRouter();
}

window.addEventListener('DOMContentLoaded', boot);
window.addEventListener('storage', () => {
  applyTheme();
  initLanguage();
});

window.MediGuard = { t, getCurrentLanguage, logout, isAuthenticated };
