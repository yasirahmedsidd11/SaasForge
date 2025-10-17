/**
 * Header Component
 * Application header with navigation
 */

import { useAuth, useTheme } from '../../hooks';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <h1>SaaSForge</h1>
        </div>

        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/users">Users</a></li>
            <li><a href="/settings">Settings</a></li>
          </ul>
        </nav>

        <div className="header__actions">
          <button
            onClick={toggleTheme}
            className="header__theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {user && (
            <div className="header__user">
              <span className="header__user-name">
                {user.firstName} {user.lastName}
              </span>
              <button onClick={logout} className="header__logout">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

