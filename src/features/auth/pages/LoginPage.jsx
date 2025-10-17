/**
 * Login Page
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../hooks';
import { Button, Input } from '../../../components/common';
import { ROUTES } from '../../../config';
import './AuthPages.css';

const LoginPage = () => {
  const { login, isLoading, error } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
  };

  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <div className="auth-page__header">
            <h1 className="auth-page__title">Welcome Back</h1>
            <p className="auth-page__subtitle">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-page__form">
            {error && <div className="auth-page__error">{error}</div>}

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              fullWidth
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              fullWidth
            />

            <div className="auth-page__checkbox">
              <label>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
            </div>

            <Button type="submit" variant="primary" fullWidth loading={isLoading}>
              Sign In
            </Button>
          </form>

          <div className="auth-page__footer">
            <Link to={ROUTES.FORGOT_PASSWORD} className="auth-page__link">
              Forgot password?
            </Link>
            <p className="auth-page__footer-text">
              Don't have an account?{' '}
              <Link to={ROUTES.REGISTER} className="auth-page__link">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

