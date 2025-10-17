/**
 * Mock Data
 * Sample data for development and testing
 */

export const mockUsers = [
  {
    id: '1',
    email: 'admin@saasforge.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=1',
    phone: '+1234567890',
    dateOfBirth: '1990-01-15',
    createdAt: '2024-01-01T00:00:00Z',
    permissions: ['users.view', 'users.create', 'users.edit', 'users.delete', 'settings.manage'],
  },
  {
    id: '2',
    email: 'manager@saasforge.com',
    firstName: 'Manager',
    lastName: 'User',
    role: 'manager',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=2',
    phone: '+1234567891',
    dateOfBirth: '1992-05-20',
    createdAt: '2024-01-15T00:00:00Z',
    permissions: ['users.view', 'users.edit'],
  },
  {
    id: '3',
    email: 'user@saasforge.com',
    firstName: 'Regular',
    lastName: 'User',
    role: 'user',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=3',
    phone: '+1234567892',
    dateOfBirth: '1995-08-10',
    createdAt: '2024-02-01T00:00:00Z',
    permissions: ['users.view'],
  },
];

export const mockDashboardStats = {
  totalUsers: 1250,
  activeUsers: 980,
  revenue: 125000,
  growth: 12.5,
  recentActivity: [
    {
      id: '1',
      type: 'user_registered',
      message: 'New user registered',
      user: 'John Doe',
      timestamp: '2024-10-17T10:30:00Z',
    },
    {
      id: '2',
      type: 'payment_received',
      message: 'Payment received',
      amount: '$299',
      timestamp: '2024-10-17T09:15:00Z',
    },
    {
      id: '3',
      type: 'user_upgraded',
      message: 'User upgraded to premium',
      user: 'Jane Smith',
      timestamp: '2024-10-17T08:45:00Z',
    },
  ],
};

export const mockNotifications = [
  {
    id: '1',
    type: 'info',
    title: 'Welcome to SaaSForge',
    message: 'Thank you for using our platform',
    read: false,
    timestamp: '2024-10-17T10:00:00Z',
  },
  {
    id: '2',
    type: 'success',
    title: 'Profile Updated',
    message: 'Your profile has been successfully updated',
    read: false,
    timestamp: '2024-10-17T09:30:00Z',
  },
  {
    id: '3',
    type: 'warning',
    title: 'Payment Due',
    message: 'Your subscription payment is due in 3 days',
    read: true,
    timestamp: '2024-10-16T15:00:00Z',
  },
];

export const mockSettings = {
  profile: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    bio: 'Software developer and technology enthusiast',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  preferences: {
    language: 'en',
    theme: 'light',
    timezone: 'UTC',
    notifications: {
      email: true,
      push: false,
      inApp: true,
    },
  },
  security: {
    twoFactorEnabled: false,
    lastPasswordChange: '2024-09-01T00:00:00Z',
    activeSessions: 2,
  },
};

export default {
  mockUsers,
  mockDashboardStats,
  mockNotifications,
  mockSettings,
};

