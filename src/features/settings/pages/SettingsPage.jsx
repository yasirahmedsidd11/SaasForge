/**
 * Settings Page
 */

import { Header, Footer } from '../../../components/layout';
import '../../../features/dashboard/pages/DashboardPage.css';

const SettingsPage = () => {
  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="dashboard">
          <h1 className="dashboard__title">Settings</h1>
          <p className="dashboard__subtitle">Manage your settings</p>

          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-xl)',
            marginTop: 'var(--spacing-lg)',
          }}>
            <h3>Profile Settings</h3>
            <p>Profile settings will be displayed here...</p>

            <h3 style={{ marginTop: 'var(--spacing-xl)' }}>Preferences</h3>
            <p>User preferences will be displayed here...</p>

            <h3 style={{ marginTop: 'var(--spacing-xl)' }}>Security</h3>
            <p>Security settings will be displayed here...</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SettingsPage;

