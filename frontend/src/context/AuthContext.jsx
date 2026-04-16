import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('token'));
  const navigate = useNavigate();

  // Listen for the custom "token-expired" event fired by the axios interceptor
  useEffect(() => {
    const handleTokenExpired = () => {
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
    };

    window.addEventListener('token-expired', handleTokenExpired);
    return () => window.removeEventListener('token-expired', handleTokenExpired);
  }, [navigate]);

  // Handle activity: we could ping /api/auth/refresh every few minutes if active
  useEffect(() => {
    if (!isAuthenticated) return;

    let activityTimeout;
    const resetTimer = () => {
      clearTimeout(activityTimeout);
      // Refresh token if active, wait e.g. 10 minutes (before 15m expires)
      activityTimeout = setTimeout(async () => {
        try {
          const res = await api.post('/auth/refresh');
          localStorage.setItem('token', res.data.token);
        } catch (error) {
          // If refresh fails, let it be. The interceptor will catch it on the next request
        }
      }, 10 * 60 * 1000); // 10 minutes
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    resetTimer();

    return () => {
      clearTimeout(activityTimeout);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, [isAuthenticated]);

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    setIsAuthenticated(true);
    navigate('/');
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
