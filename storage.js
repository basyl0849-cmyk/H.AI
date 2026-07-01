const STORAGE_PREFIX = 'mediguard';

export const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}:${key}`));
    } catch {
      return localStorage.getItem(`${STORAGE_PREFIX}:${key}`);
    }
  },
  set(key, value) {
    localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(`${STORAGE_PREFIX}:${key}`);
  },
};

export function initStorage() {
  if (!storage.get('theme')) storage.set('theme', 'light');
  if (!storage.get('lang')) storage.set('lang', 'en');
}
