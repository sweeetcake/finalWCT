import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';
import { authApi, getToken, setToken, clearToken } from '../services/api';

const Account = () => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const navigate = useNavigate();

  const getDisplayName = (value) => {
    const namePart = value.split('@')[0].trim();
    return namePart ? namePart.charAt(0).toUpperCase() + namePart.slice(1) : 'Guest';
  };

  const saveUserSession = (role, userProfile) => {
    localStorage.setItem('sweetcake_user', role);
    localStorage.setItem('sweetcake_user_profile', JSON.stringify(userProfile));
  };

  const routeByRole = (role) => {
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/user');
    }
  };

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    authApi
      .me()
      .then((data) => {
        const user = data.user;
        if (user?.email) {
          const role = user.role || 'customer';
          saveUserSession(role, {
            displayName: user.name || getDisplayName(user.email),
            email: user.email,
            photoURL:
              'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            role,
          });
          routeByRole(role);
        }
      })
      .catch(() => {
        clearToken();
        localStorage.removeItem('sweetcake_user');
        localStorage.removeItem('sweetcake_user_profile');
      });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setStatusMessage('Please enter your email address.');
      return;
    }

    if (!password) {
      setStatusMessage('Please enter your password.');
      return;
    }

    if (isRegisterMode) {
      if (!name.trim()) {
        setStatusMessage('Please enter your name.');
        return;
      }
      if (password !== passwordConfirmation) {
        setStatusMessage('Passwords do not match.');
        return;
      }
    }

    setLoading(true);
    try {
      const data = isRegisterMode
        ? await authApi.register(name.trim(), trimmedEmail, password, passwordConfirmation)
        : await authApi.login(trimmedEmail, password);

      if (data.token && data.user) {
        setToken(data.token);
        const role = data.user.role || 'customer';
        saveUserSession(role, {
          displayName: data.user.name || getDisplayName(data.user.email),
          email: data.user.email,
          photoURL:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
          role,
        });
        routeByRole(role);
      }
    } catch (error) {
      setStatusMessage(error.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dash-body">
      {/* LOGIN / AUTHENTICATION VIEW */}
      <div id="authView" className="auth-container">
        <div className="auth-card">
          <h1 className="auth-logo">
            <span>sweet</span>cake
          </h1>
          <p className="auth-subtitle">
            {isRegisterMode ? 'Create your customer account' : 'Sign in to access your dashboard'}
          </p>
          {statusMessage && <div className="auth-status">{statusMessage}</div>}
          <form id="loginForm" onSubmit={handleSubmit}>
            {isRegisterMode && (
              <div className="auth-group">
                <label className="auth-label">Full Name</label>
                <div className="auth-input-wrapper">
                  <User />
                  <input
                    type="text"
                    className="auth-input"
                    placeholder="Your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div className="auth-group">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrapper">
                <Mail />
                <input
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="auth-group">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrapper">
                <Lock />
                <input
                  type="password"
                  className="auth-input"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {isRegisterMode && (
              <div className="auth-group">
                <label className="auth-label">Confirm Password</label>
                <div className="auth-input-wrapper">
                  <Lock />
                  <input
                    type="password"
                    className="auth-input"
                    placeholder="••••••••"
                    required
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                  />
                </div>
              </div>
            )}
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Please wait...' : isRegisterMode ? 'Create Account' : 'Log In'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.9rem' }}>
            <button
              type="button"
              onClick={() => {
                setIsRegisterMode((prev) => !prev);
                setStatusMessage('');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#D81B60',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              {isRegisterMode ? 'Already have an account? Log in' : 'Need an account? Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;
