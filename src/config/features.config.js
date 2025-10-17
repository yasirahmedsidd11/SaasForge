/**
 * Feature Flags Configuration
 * Control feature availability across the application
 */

import ENV from './env';

export const FEATURES = {
  // Authentication Features
  SOCIAL_LOGIN: true,
  TWO_FACTOR_AUTH: true,
  EMAIL_VERIFICATION: true,
  PASSWORD_RESET: true,
  
  // User Features
  USER_PROFILE_UPLOAD: true,
  USER_MANAGEMENT: true,
  ROLE_BASED_ACCESS: true,
  
  // Dashboard Features
  ANALYTICS_DASHBOARD: true,
  REAL_TIME_UPDATES: false,
  EXPORT_DATA: true,
  
  // UI Features
  DARK_MODE: true,
  MULTI_LANGUAGE: true,
  ACCESSIBILITY_MODE: true,
  
  // Communication
  IN_APP_NOTIFICATIONS: true,
  EMAIL_NOTIFICATIONS: true,
  PUSH_NOTIFICATIONS: false,
  
  // Development Features
  DEBUG_MODE: ENV.IS_DEV,
  MOCK_API: ENV.IS_DEV,
  PERFORMANCE_MONITORING: ENV.IS_PROD,
  ERROR_TRACKING: ENV.ENABLE_ERROR_TRACKING,
  ANALYTICS: ENV.ENABLE_ANALYTICS,
};

/**
 * Check if a feature is enabled
 * @param {string} featureName - Name of the feature
 * @returns {boolean}
 */
export const isFeatureEnabled = (featureName) => {
  return FEATURES[featureName] === true;
};

/**
 * Get all enabled features
 * @returns {string[]}
 */
export const getEnabledFeatures = () => {
  return Object.entries(FEATURES)
    .filter(([_, enabled]) => enabled === true)
    .map(([feature]) => feature);
};

export default FEATURES;

