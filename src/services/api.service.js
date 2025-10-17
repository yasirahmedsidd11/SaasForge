/**
 * API Service
 * Axios instance with interceptors and error handling
 */

import axios from 'axios';
import { API_CONFIG, HTTP_STATUS } from '../config';
import { StorageService } from './storage.service';
import logger from '../lib/logger';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: API_CONFIG.headers,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    const token = StorageService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking
    config.headers['X-Request-ID'] = generateRequestId();

    logger.debug(`API Request: ${config.method?.toUpperCase()} ${config.url}`, {
      params: config.params,
      data: config.data,
    });

    return config;
  },
  (error) => {
    logger.error('Request interceptor error', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    logger.debug(`API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
      status: response.status,
      data: response.data,
    });

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle network errors
    if (!error.response) {
      logger.error('Network error', error);
      return Promise.reject({
        message: 'Network error. Please check your internet connection.',
        type: 'network',
      });
    }

    const { status, data } = error.response;

    logger.error(`API Error: ${status} - ${originalRequest.url}`, {
      status,
      data,
      url: originalRequest.url,
    });

    // Handle 401 Unauthorized - Token expired
    if (status === HTTP_STATUS.UNAUTHORIZED && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh token
        const newToken = await refreshAuthToken();
        
        if (newToken) {
          StorageService.setToken(newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        StorageService.clearAuth();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // Handle 403 Forbidden
    if (status === HTTP_STATUS.FORBIDDEN) {
      return Promise.reject({
        message: 'You do not have permission to perform this action.',
        type: 'forbidden',
        status,
      });
    }

    // Handle 404 Not Found
    if (status === HTTP_STATUS.NOT_FOUND) {
      return Promise.reject({
        message: 'The requested resource was not found.',
        type: 'not_found',
        status,
      });
    }

    // Handle 429 Too Many Requests
    if (status === HTTP_STATUS.TOO_MANY_REQUESTS) {
      return Promise.reject({
        message: 'Too many requests. Please try again later.',
        type: 'rate_limit',
        status,
      });
    }

    // Handle 500 Internal Server Error
    if (status >= 500) {
      return Promise.reject({
        message: 'Server error. Please try again later.',
        type: 'server_error',
        status,
      });
    }

    // Handle validation errors
    if (status === HTTP_STATUS.UNPROCESSABLE_ENTITY) {
      return Promise.reject({
        message: data.message || 'Validation error',
        type: 'validation',
        errors: data.errors || {},
        status,
      });
    }

    // Generic error
    return Promise.reject({
      message: data.message || 'An error occurred',
      type: 'error',
      status,
      data,
    });
  }
);

/**
 * Refresh authentication token
 */
const refreshAuthToken = async () => {
  try {
    const refreshToken = StorageService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await axios.post(
      `${API_CONFIG.baseURL}/auth/refresh`,
      { refreshToken }
    );

    return response.data.token;
  } catch (error) {
    logger.error('Failed to refresh token', error);
    throw error;
  }
};

/**
 * Generate unique request ID
 */
const generateRequestId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * API Service methods
 */
export const ApiService = {
  /**
   * GET request
   */
  get: (url, config = {}) => {
    return apiClient.get(url, config);
  },

  /**
   * POST request
   */
  post: (url, data, config = {}) => {
    return apiClient.post(url, data, config);
  },

  /**
   * PUT request
   */
  put: (url, data, config = {}) => {
    return apiClient.put(url, data, config);
  },

  /**
   * PATCH request
   */
  patch: (url, data, config = {}) => {
    return apiClient.patch(url, data, config);
  },

  /**
   * DELETE request
   */
  delete: (url, config = {}) => {
    return apiClient.delete(url, config);
  },

  /**
   * Upload file
   */
  upload: (url, file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);

    return apiClient.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percentCompleted);
        }
      },
    });
  },

  /**
   * Download file
   */
  download: (url, filename) => {
    return apiClient.get(url, {
      responseType: 'blob',
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  },
};

export default apiClient;

