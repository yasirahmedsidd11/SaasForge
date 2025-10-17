/**
 * Mock API Handlers
 * MSW (Mock Service Worker) request handlers for development
 */

// This file is structured to work with MSW (Mock Service Worker)
// Install MSW: npm install msw --save-dev
// Uncomment and use when MSW is set up

import { mockUsers, mockDashboardStats, mockNotifications, mockSettings } from './data';

// Helper to simulate network delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock token for authentication
const MOCK_TOKEN = 'mock_jwt_token_for_development';
const MOCK_REFRESH_TOKEN = 'mock_refresh_token_for_development';

/**
 * Mock handlers for API requests
 * These can be used with MSW or as reference for API responses
 */
export const mockHandlers = {
  // Auth handlers
  auth: {
    login: async (credentials) => {
      await delay();
      
      const user = mockUsers.find((u) => u.email === credentials.email);
      
      if (!user) {
        throw new Error('Invalid credentials');
      }

      return {
        token: MOCK_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN,
        user,
      };
    },

    register: async (userData) => {
      await delay();
      
      const newUser = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: 'user',
        status: 'active',
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        permissions: ['users.view'],
        createdAt: new Date().toISOString(),
      };

      return {
        token: MOCK_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN,
        user: newUser,
      };
    },

    logout: async () => {
      await delay(200);
      return { success: true };
    },

    forgotPassword: async (email) => {
      await delay();
      return {
        success: true,
        message: 'Password reset email sent',
      };
    },

    resetPassword: async (token, password) => {
      await delay();
      return {
        success: true,
        message: 'Password reset successfully',
      };
    },
  },

  // User handlers
  users: {
    getProfile: async () => {
      await delay();
      return mockUsers[0];
    },

    updateProfile: async (profileData) => {
      await delay();
      return {
        ...mockUsers[0],
        ...profileData,
      };
    },

    getUsers: async (params = {}) => {
      await delay();
      const { page = 1, limit = 10 } = params;
      
      return {
        data: mockUsers,
        pagination: {
          page,
          limit,
          total: mockUsers.length,
          totalPages: Math.ceil(mockUsers.length / limit),
        },
      };
    },

    getUserById: async (id) => {
      await delay();
      const user = mockUsers.find((u) => u.id === id);
      
      if (!user) {
        throw new Error('User not found');
      }
      
      return user;
    },

    changePassword: async (passwords) => {
      await delay();
      return {
        success: true,
        message: 'Password changed successfully',
      };
    },
  },

  // Dashboard handlers
  dashboard: {
    getStats: async () => {
      await delay();
      return mockDashboardStats;
    },

    getRecentActivity: async () => {
      await delay();
      return mockDashboardStats.recentActivity;
    },

    getNotifications: async () => {
      await delay();
      return mockNotifications;
    },
  },

  // Settings handlers
  settings: {
    getSettings: async () => {
      await delay();
      return mockSettings;
    },

    updatePreferences: async (preferences) => {
      await delay();
      return {
        ...mockSettings.preferences,
        ...preferences,
      };
    },

    updateSecurity: async (securityData) => {
      await delay();
      return {
        ...mockSettings.security,
        ...securityData,
      };
    },
  },
};

// Example MSW handlers (uncomment when MSW is set up)
/*
import { rest } from 'msw';

export const handlers = [
  // Auth endpoints
  rest.post('/api/auth/login', async (req, res, ctx) => {
    const credentials = await req.json();
    try {
      const data = await mockHandlers.auth.login(credentials);
      return res(ctx.status(200), ctx.json(data));
    } catch (error) {
      return res(ctx.status(401), ctx.json({ message: error.message }));
    }
  }),

  rest.post('/api/auth/register', async (req, res, ctx) => {
    const userData = await req.json();
    const data = await mockHandlers.auth.register(userData);
    return res(ctx.status(201), ctx.json(data));
  }),

  // User endpoints
  rest.get('/api/users/profile', async (req, res, ctx) => {
    const data = await mockHandlers.users.getProfile();
    return res(ctx.status(200), ctx.json(data));
  }),

  // Add more endpoints as needed...
];
*/

export default mockHandlers;

