import { storage } from './storage.js';

export function initAuth() {
  if (!storage.get('session')) {
    storage.set('session', { authenticated: false });
  }
}

export function isAuthenticated() {
  return Boolean(storage.get('session')?.authenticated);
}

export function login() {
  storage.set('session', { authenticated: true });
}

export function logout() {
  storage.set('session', { authenticated: false });
}
