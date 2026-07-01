import { storage } from './storage.js';

let currentTheme = 'light';

export function initTheme() {
  currentTheme = storage.get('theme') || 'light';
}

export function applyTheme() {
  const theme = storage.get('theme') || currentTheme || 'light';
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.body.dataset.theme = theme;
}

export function toggleTheme() {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  currentTheme = next;
  storage.set('theme', next);
  applyTheme();
}

export function getCurrentTheme() {
  return currentTheme;
}
