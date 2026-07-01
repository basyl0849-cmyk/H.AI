import { storage } from './storage.js';

let translations = {};
let currentLanguage = 'en';

export async function loadTranslations() {
  const lang = storage.get('lang') || 'en';
  try {
    const response = await fetch(`../translations/${lang}.json`);
    translations = await response.json();
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-lang', lang);
  } catch (error) {
    console.warn('Translation load failed', error);
    translations = {};
  }
}

export function initLanguage() {
  currentLanguage = storage.get('lang') || 'en';
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.body.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
}

export function setLanguage(lang) {
  storage.set('lang', lang);
  currentLanguage = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('data-lang', lang);
  window.dispatchEvent(new Event('languagechange'));
}

export function getCurrentLanguage() {
  return currentLanguage;
}

export function t(key) {
  return translations[key] || key;
}
