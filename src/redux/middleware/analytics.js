/**
 * Redux Analytics Middleware
 * Tracks Redux actions in analytics
 */

import analytics from '../../lib/analytics';
import logger from '../../lib/logger';

// Actions to track in analytics
const TRACKED_ACTIONS = [
  'auth/login',
  'auth/logout',
  'auth/register',
  'user/updateProfile',
  'settings/updatePreferences',
];

const analyticsMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  try {
    // Track specific actions
    if (TRACKED_ACTIONS.some((tracked) => action.type.includes(tracked))) {
      analytics.track(action.type, {
        payload: action.payload,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    logger.error('Analytics middleware error', error);
  }

  return result;
};

export default analyticsMiddleware;

