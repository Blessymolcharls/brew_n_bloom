/**
 * Brew & Bloom — LocalStorage Persistence Wrapper
 */

const STORAGE_KEYS = {
  SETTINGS: 'brew_and_bloom_settings_v1',
  SAVE_DATA: 'brew_and_bloom_save_v1',
};

export const DEFAULT_SETTINGS = {
  soundEnabled: true,
  sfxEnabled: true,
  musicEnabled: false,
  rainEnabled: true,
  reducedMotion: false,
};

/**
 * Safely read and parse a JSON key from localStorage.
 * @param {string} key
 * @returns {any|null}
 */
function safeRead(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Safely serialize and write a value to localStorage.
 * @param {string} key
 * @param {any} value
 * @returns {boolean}
 */
function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Load user settings merged with defaults.
 * @returns {typeof DEFAULT_SETTINGS}
 */
export function loadSettings() {
  const stored = safeRead(STORAGE_KEYS.SETTINGS);
  if (!stored || typeof stored !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
  };
}

/**
 * Persist user settings to localStorage.
 * @param {typeof DEFAULT_SETTINGS} settings
 * @returns {boolean}
 */
export function saveSettings(settings) {
  return safeWrite(STORAGE_KEYS.SETTINGS, settings);
}

/**
 * Check whether a saved game record exists for the Continue button.
 * @returns {boolean}
 */
export function hasSavedGame() {
  const save = safeRead(STORAGE_KEYS.SAVE_DATA);
  return Boolean(save && typeof save === 'object' && save.day >= 1);
}

/**
 * Load saved game data if available.
 * @returns {object|null}
 */
export function loadSavedGame() {
  return safeRead(STORAGE_KEYS.SAVE_DATA);
}

/**
 * Clear all saved settings and save data.
 * @returns {void}
 */
export function clearAllData() {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    window.localStorage.removeItem(STORAGE_KEYS.SAVE_DATA);
  } catch {
    // Ignore storage unavailability
  }
}
