/**
 * Dashboard Page
 */

import { Header, Footer } from '../../../components/layout';
import './DashboardPage.css';

const DashboardPage = () => {
  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="dashboard">
          <h1 className="dashboard__title">Dashboard</h1>
          <p className="dashboard__subtitle">Welcome to your dashboard</p>

          <div className="dashboard__grid">
            <div className="dashboard__card">
              <h3>Total Users</h3>
              <p className="dashboard__metric">1,250</p>
            </div>
            <div className="dashboard__card">
              <h3>Active Users</h3>
              <p className="dashboard__metric">980</p>
            </div>
            <div className="dashboard__card">
              <h3>Revenue</h3>
              <p className="dashboard__metric">$125,000</p>
            </div>
            <div className="dashboard__card">
              <h3>Growth</h3>
              <p className="dashboard__metric">+12.5%</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;

