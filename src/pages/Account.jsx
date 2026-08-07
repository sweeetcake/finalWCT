import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
} from 'firebase/auth';

const Account = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user?.email) {
        const role = isAdminEmail(user.email) ? 'admin' : 'customer';
        const userProfile = {
          displayName: getDisplayName(user.email),
          email: user.email,
          photoURL:
            user.photoURL ||
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
          role,
        };
        saveUserSession(role, userProfile);
        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/user');
        }
      }
    });
    return unsubscribe;
  }, [navigate]);

  const ADMIN_EMAILS = ['admin@gmail.com', 'admin@petcare.com'];

  const getDisplayName = (value) => {
    const namePart = value.split('@')[0].trim();
    return namePart ? namePart.charAt(0).toUpperCase() + namePart.slice(1) : 'Guest';
  };

  const isAdminEmail = (email) => {
    const normalized = email.trim().toLowerCase();
    return ADMIN_EMAILS.includes(normalized);
  };

  const saveUserSession = (role, userProfile) => {
    localStorage.setItem('sweetcake_user', role);
    localStorage.setItem('sweetcake_user_profile', JSON.stringify(userProfile));
  };

  const handleLogin = async (e) => {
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

    try {
      const userCredential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
      const user = userCredential.user;
      if (user?.email) {
        const role = isAdminEmail(user.email) ? 'admin' : 'customer';
        const userProfile = {
          displayName: getDisplayName(user.email),
          email: user.email,
          photoURL:
            user.photoURL ||
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
          role,
        };
        saveUserSession(role, userProfile);
        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/user');
        }
      }
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
          const user = userCredential.user;
          const role = isAdminEmail(user.email) ? 'admin' : 'customer';
          const userProfile = {
            displayName: getDisplayName(user.email),
            email: user.email,
            photoURL:
              user.photoURL ||
              'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            role,
          };
          saveUserSession(role, userProfile);
          if (role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/user');
          }
        } catch (signUpError) {
          setStatusMessage(signUpError.message);
        }
      } else if (error.code === 'auth/too-many-requests') {
        setStatusMessage('Too many login attempts. Please try again in a few minutes.');
      } else {
        setStatusMessage(error.message || 'Login failed.');
      }
    }
  };

  const handleGoogleLogin = async () => {
    setStatusMessage('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      if (user?.email) {
        const role = isAdminEmail(user.email) ? 'admin' : 'customer';
        const userProfile = {
          displayName: getDisplayName(user.email),
          email: user.email,
          photoURL:
            user.photoURL ||
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
          role,
        };
        saveUserSession(role, userProfile);
        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/user');
        }
      }
    } catch (error) {
      if (error.code === 'auth/too-many-requests') {
        setStatusMessage('Too many login attempts. Please try again in a few minutes.');
      } else {
        setStatusMessage(error.message || 'Google login failed.');
      }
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
          <p className="auth-subtitle">Sign in to access your dashboard</p>
          {statusMessage && <div className="auth-status">{statusMessage}</div>}
          <form id="loginForm" onSubmit={handleLogin}>
            <div className="auth-group">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrapper">
                <Mail />
                <input
                  type="email"
                  className="auth-input"
                  placeholder="admin@petcare.com"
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
            <button type="submit" className="auth-btn">
              Log In
            </button>
          </form>
          <div className="auth-divider">or</div>
          <button className="btn-google" type="button" onClick={handleGoogleLogin}>
            <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
