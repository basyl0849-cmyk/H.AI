import { storage } from './storage.js';

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}`);
  return response.json();
}

export async function loadPatients() {
  const basePatients = await fetchJson('../data/patients.json');
  const storedPatients = storage.get('patients') || [];
  return [...basePatients, ...storedPatients];
}

export async function loadDrugs() {
  return fetchJson('../data/drugs.json');
}

export async function loadInteractions() {
  return fetchJson('../data/interactions.json');
}

export async function loadDiseases() {
  return fetchJson('../data/diseases.json');
}

export async function loadReports() {
  return fetchJson('../data/reports.json');
}

export async function loadSettings() {
  return fetchJson('../data/settings.json');
}
