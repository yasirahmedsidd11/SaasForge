/**
 * Storage Service
 * LocalStorage and SessionStorage management
 */

import { ENV } from '../config';
import logger from '../lib/logger';

const STORAGE_PREFIX = 'saasforge_';

class StorageManager {
  constructor(storageType = 'localStorage') {
    this.storage = storageType === 'sessionStorage' ? window.sessionStorage : window.localStorage;
  }

  /**
   * Get prefixed key
   */
  _getKey(key) {
    return `${STORAGE_PREFIX}${key}`;
  }

  /**
   * Set item in storage
   */
  set(key, value) {
    try {
      const serializedValue = JSON.stringify(value);
      this.storage.setItem(this._getKey(key), serializedValue);
      return true;
    } catch (error) {
      logger.error('Failed to set storage item', { key, error });
      return false;
    }
  }

  /**
   * Get item from storage
   */
  get(key, defaultValue = null) {
    try {
      const item = this.storage.getItem(this._getKey(key));
      if (item === null) {
        return defaultValue;
      }
      return JSON.parse(item);
    } catch (error) {
      logger.error('Failed to get storage item', { key, error });
      return defaultValue;
    }
  }

  /**
   * Remove item from storage
   */
  remove(key) {
    try {
      this.storage.removeItem(this._getKey(key));
      return true;
    } catch (error) {
      logger.error('Failed to remove storage item', { key, error });
      return false;
    }
  }

  /**
   * Clear all items from storage
   */
  clear() {
    try {
      // Only clear items with our prefix
      const keys = Object.keys(this.storage);
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          this.storage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      logger.error('Failed to clear storage', error);
      return false;
    }
  }

  /**
   * Check if key exists
   */
  has(key) {
    return this.storage.getItem(this._getKey(key)) !== null;
  }

  /**
   * Get all keys
   */
  keys() {
    try {
      const keys = Object.keys(this.storage);
      return keys
        .filter((key) => key.startsWith(STORAGE_PREFIX))
        .map((key) => key.replace(STORAGE_PREFIX, ''));
    } catch (error) {
      logger.error('Failed to get storage keys', error);
      return [];
    }
  }

  /**
   * Get storage size in bytes
   */
  getSize() {
    let size = 0;
    try {
      const keys = Object.keys(this.storage);
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          const item = this.storage.getItem(key);
          size += item ? item.length : 0;
        }
      });
      return size;
    } catch (error) {
      logger.error('Failed to calculate storage size', error);
      return 0;
    }
  }
}

// Create instances
const localStorageManager = new StorageManager('localStorage');
const sessionStorageManager = new StorageManager('sessionStorage');

/**
 * Storage Service with auth helpers
 */
export const StorageService = {
  // General storage methods
  local: localStorageManager,
  session: sessionStorageManager,

  // Auth-specific methods
  setToken: (token) => {
    return localStorageManager.set(ENV.AUTH_TOKEN_KEY, token);
  },

  getToken: () => {
    return localStorageManager.get(ENV.AUTH_TOKEN_KEY);
  },

  setRefreshToken: (token) => {
    return localStorageManager.set(ENV.REFRESH_TOKEN_KEY, token);
  },

  getRefreshToken: () => {
    return localStorageManager.get(ENV.REFRESH_TOKEN_KEY);
  },

  setUser: (user) => {
    return localStorageManager.set('user', user);
  },

  getUser: () => {
    return localStorageManager.get('user');
  },

  clearAuth: () => {
    localStorageManager.remove(ENV.AUTH_TOKEN_KEY);
    localStorageManager.remove(ENV.REFRESH_TOKEN_KEY);
    localStorageManager.remove('user');
    return true;
  },

  // Preferences
  setPreferences: (preferences) => {
    return localStorageManager.set('preferences', preferences);
  },

  getPreferences: () => {
    return localStorageManager.get('preferences', {});
  },

  // Theme
  setTheme: (theme) => {
    return localStorageManager.set('theme', theme);
  },

  getTheme: () => {
    return localStorageManager.get('theme', 'light');
  },

  // Language
  setLanguage: (language) => {
    return localStorageManager.set('language', language);
  },

  getLanguage: () => {
    return localStorageManager.get('language', 'en');
  },
};

export default StorageService;

