/**
 * Users Page
 */

import { Header, Footer } from '../../../components/layout';
import '../../../features/dashboard/pages/DashboardPage.css';

const UsersPage = () => {
  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="dashboard">
          <h1 className="dashboard__title">Users</h1>
          <p className="dashboard__subtitle">Manage your users</p>

          <div style={{
            backgroundColor: 'var(--bg-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-xl)',
            marginTop: 'var(--spacing-lg)',
          }}>
            <p>Users table will be displayed here...</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default UsersPage;

