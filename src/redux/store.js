/**
 * Redux Store Configuration
 */

import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import {
  loggerMiddleware,
  analyticsMiddleware,
  errorTrackingMiddleware,
} from './middleware';
import { ENV } from '../config';

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat([
      errorTrackingMiddleware,
      analyticsMiddleware,
      ...(ENV.IS_DEV ? [loggerMiddleware] : []),
    ]),
  devTools: ENV.IS_DEV,
});

export default store;

