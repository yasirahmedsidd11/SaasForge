/**
 * i18next Configuration
 * Internationalization setup
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { StorageService } from '../services';

// Import translation files
// You'll need to create these files in src/locales/
const resources = {
  en: {
    translation: {
      // Common
      common: {
        welcome: 'Welcome',
        loading: 'Loading...',
        error: 'Error',
        success: 'Success',
        cancel: 'Cancel',
        confirm: 'Confirm',
        save: 'Save',
        delete: 'Delete',
        edit: 'Edit',
        search: 'Search',
        filter: 'Filter',
        clear: 'Clear',
      },
      // Auth
      auth: {
        login: 'Login',
        logout: 'Logout',
        register: 'Register',
        email: 'Email',
        password: 'Password',
        forgotPassword: 'Forgot Password?',
        rememberMe: 'Remember Me',
      },
      // Dashboard
      dashboard: {
        title: 'Dashboard',
        welcome: 'Welcome back!',
      },
      // Settings
      settings: {
        title: 'Settings',
        profile: 'Profile',
        preferences: 'Preferences',
        security: 'Security',
      },
    },
  },
  // Add more languages as needed
  // es: { translation: { ... } },
  // fr: { translation: { ... } },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: StorageService.getLanguage() || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;

