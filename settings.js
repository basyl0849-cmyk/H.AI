import { t } from '../language.js';
import { getCurrentTheme, toggleTheme } from '../theme.js';
import { setLanguage, getCurrentLanguage } from '../language.js';
import { storage } from '../storage.js';
import { createToast } from '../utils.js';

export function renderSettingsPage(container) {
  const theme = getCurrentTheme();
  const lang = getCurrentLanguage();
  container.innerHTML = `
    <div class="page-shell">
      <div class="card stat-card" style="margin-bottom:16px;">
        <h1 style="margin:0 0 4px">${t('settings.title')}</h1>
        <p class="muted" style="margin:0">${t('settings.subtitle')}</p>
      </div>
      <div class="grid grid-2">
        <div class="card panel-card">
          <h3>${t('settings.theme')}</h3>
          <div class="topbar-actions">
            <button class="btn" id="theme-setting">${theme === 'dark' ? 'Light' : 'Dark'}</button>
          </div>
        </div>
        <div class="card panel-card">
          <h3>${t('settings.language')}</h3>
          <div class="topbar-actions">
            <button class="btn" id="lang-setting">${lang === 'ar' ? 'English' : 'العربية'}</button>
          </div>
        </div>
        <div class="card panel-card">
          <h3>${t('settings.notifications')}</h3>
          <label class="checkbox-item"><input type="checkbox" id="notifications" ${storage.get('notifications') ? 'checked' : ''} /> <span>Enable alerts</span></label>
        </div>
        <div class="card panel-card">
          <h3>${t('settings.profile')}</h3>
          <p><strong>Dr. Lina Hassan</strong></p>
          <p class="muted">Clinical Pharmacist</p>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#theme-setting')?.addEventListener('click', () => {
    toggleTheme();
    createToast('Theme updated');
    renderSettingsPage(container);
  });

  container.querySelector('#lang-setting')?.addEventListener('click', () => {
    const next = getCurrentLanguage() === 'en' ? 'ar' : 'en';
    setLanguage(next);
    createToast('Language updated');
    renderSettingsPage(container);
  });

  container.querySelector('#notifications')?.addEventListener('change', (event) => {
    storage.set('notifications', event.target.checked);
    createToast('Preferences saved');
  });
}
