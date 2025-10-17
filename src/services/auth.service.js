/**
 * Authentication Service
 * Handles authentication-related operations
 */

import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { API_ENDPOINTS } from '../config';
import logger from '../lib/logger';

export const AuthService = {
  /**
   * Login user
   */
  login: async (credentials) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      const { token, refreshToken, user } = response.data;

      // Store tokens and user data
      StorageService.setToken(token);
      StorageService.setRefreshToken(refreshToken);
      StorageService.setUser(user);

      logger.info('User logged in successfully', { userId: user.id });
      return { user, token };
    } catch (error) {
      logger.error('Login failed', error);
      throw error;
    }
  },

  /**
   * Register new user
   */
  register: async (userData) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      const { token, refreshToken, user } = response.data;

      // Store tokens and user data
      StorageService.setToken(token);
      StorageService.setRefreshToken(refreshToken);
      StorageService.setUser(user);

      logger.info('User registered successfully', { userId: user.id });
      return { user, token };
    } catch (error) {
      logger.error('Registration failed', error);
      throw error;
    }
  },

  /**
   * Logout user
   */
  logout: async () => {
    try {
      await ApiService.post(API_ENDPOINTS.AUTH.LOGOUT);
      StorageService.clearAuth();
      logger.info('User logged out successfully');
    } catch (error) {
      logger.error('Logout failed', error);
      // Clear auth data even if API call fails
      StorageService.clearAuth();
    }
  },

  /**
   * Refresh authentication token
   */
  refreshToken: async () => {
    try {
      const refreshToken = StorageService.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await ApiService.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, {
        refreshToken,
      });

      const { token } = response.data;
      StorageService.setToken(token);

      logger.info('Token refreshed successfully');
      return token;
    } catch (error) {
      logger.error('Token refresh failed', error);
      StorageService.clearAuth();
      throw error;
    }
  },

  /**
   * Forgot password
   */
  forgotPassword: async (email) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
      logger.info('Password reset email sent', { email });
      return response.data;
    } catch (error) {
      logger.error('Forgot password failed', error);
      throw error;
    }
  },

  /**
   * Reset password
   */
  resetPassword: async (token, newPassword) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        token,
        password: newPassword,
      });
      logger.info('Password reset successfully');
      return response.data;
    } catch (error) {
      logger.error('Password reset failed', error);
      throw error;
    }
  },

  /**
   * Change password
   */
  changePassword: async (currentPassword, newPassword) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.USERS.CHANGE_PASSWORD, {
        currentPassword,
        newPassword,
      });
      logger.info('Password changed successfully');
      return response.data;
    } catch (error) {
      logger.error('Password change failed', error);
      throw error;
    }
  },

  /**
   * Verify email
   */
  verifyEmail: async (token) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { token });
      logger.info('Email verified successfully');
      return response.data;
    } catch (error) {
      logger.error('Email verification failed', error);
      throw error;
    }
  },

  /**
   * Resend verification email
   */
  resendVerification: async (email) => {
    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.RESEND_VERIFICATION, { email });
      logger.info('Verification email resent', { email });
      return response.data;
    } catch (error) {
      logger.error('Resend verification failed', error);
      throw error;
    }
  },

  /**
   * Get current user
   */
  getCurrentUser: () => {
    return StorageService.getUser();
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    const token = StorageService.getToken();
    const user = StorageService.getUser();
    return !!(token && user);
  },

  /**
   * Get auth token
   */
  getToken: () => {
    return StorageService.getToken();
  },
};

export default AuthService;

