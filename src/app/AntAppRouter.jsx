/**
 * App Router with Ant Design Pages
 * Route definitions with lazy loading
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Spin } from 'antd';
import { AuthGuard, GuestGuard } from '../guards';
import { ROUTES } from '../config';
import { PageTransition } from '../components/animations';

// Lazy load Ant Design pages
const AntLoginPage = lazy(() => import('../features/auth/pages/AntLoginPage'));
const AntRegisterPage = lazy(() => import('../features/auth/pages/AntRegisterPage'));
const ForgotPasswordPage = lazy(() => import('../features/auth/pages/ForgotPasswordPage'));
const AntDashboardPage = lazy(() => import('../features/dashboard/pages/AntDashboardPage'));
const AntUsersPage = lazy(() => import('../features/users/pages/AntUsersPage'));
const SettingsPage = lazy(() => import('../features/settings/pages/SettingsPage'));
const NotFoundPage = lazy(() => import('../components/errors/NotFoundPage'));

// Loading component
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
  }}>
    <Spin size="large" tip="Loading..." />
  </div>
);

const AntAppRouter = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Public Routes */}
        <Route
          path={ROUTES.LOGIN}
          element={
            <GuestGuard>
              <PageTransition>
                <AntLoginPage />
              </PageTransition>
            </GuestGuard>
          }
        />
        <Route
          path={ROUTES.REGISTER}
          element={
            <GuestGuard>
              <PageTransition>
                <AntRegisterPage />
              </PageTransition>
            </GuestGuard>
          }
        />
        <Route
          path={ROUTES.FORGOT_PASSWORD}
          element={
            <GuestGuard>
              <PageTransition>
                <ForgotPasswordPage />
              </PageTransition>
            </GuestGuard>
          }
        />

        {/* Protected Routes */}
        <Route
          path={ROUTES.DASHBOARD}
          element={
            <AuthGuard>
              <PageTransition>
                <AntDashboardPage />
              </PageTransition>
            </AuthGuard>
          }
        />
        <Route
          path={ROUTES.USERS}
          element={
            <AuthGuard>
              <PageTransition>
                <AntUsersPage />
              </PageTransition>
            </AuthGuard>
          }
        />
        <Route
          path={ROUTES.SETTINGS}
          element={
            <AuthGuard>
              <PageTransition>
                <SettingsPage />
              </PageTransition>
            </AuthGuard>
          }
        />

        {/* Redirect root to dashboard or login */}
        <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.DASHBOARD} replace />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AntAppRouter;

