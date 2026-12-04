import browser from './browser.js';

/* global __DEFAULT_TEAMPASS_URL__ */
const BUILD_DEFAULT_URL = typeof __DEFAULT_TEAMPASS_URL__ !== 'undefined' ? __DEFAULT_TEAMPASS_URL__ : '';

export const DEFAULTS = Object.freeze({
  serverUrl: BUILD_DEFAULT_URL,
  login: '',
  apiKey: '',
  autoLockMinutes: 15,
  pageIntegration: false,
  keepAlive: false,
});

const MANAGED_KEYS = ['serverUrl', 'apiKey', 'autoLockMinutes', 'keepAlive'];

// Valores definidos por política corporativa (Chrome: managed_schema;
// Firefox: policies.json -> "3rdparty"). Ausência de política não é erro.
export async function getManagedSettings() {
  try {
    const managed = (await browser.storage.managed.get(MANAGED_KEYS)) || {};
    return Object.fromEntries(Object.entries(managed).filter(([, v]) => v !== undefined && v !== ''));
  } catch {
    return {};
  }
}

export async function getSettings() {
  const local = await browser.storage.local.get(Object.keys(DEFAULTS));
  const managed = await getManagedSettings();
  return { ...DEFAULTS, ...local, ...managed, managedKeys: Object.keys(managed) };
}

export async function saveSettings(values) {
  const clean = {};
  for (const key of Object.keys(DEFAULTS)) if (key in values) clean[key] = values[key];
  await browser.storage.local.set(clean);
}
