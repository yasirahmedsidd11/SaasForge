/**
 * Root Reducer
 * Combines all Redux slices
 */

import { combineReducers } from '@reduxjs/toolkit';
import { authReducer, uiReducer } from './slices';

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  // Add more reducers here as you create them
});

export default rootReducer;

