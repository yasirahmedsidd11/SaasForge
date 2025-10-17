/**
 * Base API using RTK Query
 * Base configuration for all API endpoints
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import axiosBaseQuery from './axiosBaseQuery';
import { API_CONFIG } from '../../config';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery({ baseUrl: API_CONFIG.baseURL }),
  tagTypes: ['User', 'Auth', 'Dashboard', 'Settings'],
  endpoints: () => ({}),
});

export default baseApi;

