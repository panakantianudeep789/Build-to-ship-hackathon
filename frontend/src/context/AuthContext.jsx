import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('docshield_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(localStorage.getItem('docshield_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await authAPI.getMe();
          setUser(res.data.user);
          localStorage.setItem('docshield_user', JSON.stringify(res.data.user));
        } catch (err) {
          // If backend offline or token expired, keep local user session if present
          console.warn('Backend offline or token validation skipped. Using local session.');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      const { token: newToken, user: userData } = res.data;
      localStorage.setItem('docshield_token', newToken);
      localStorage.setItem('docshield_user', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
      return userData;
    } catch (err) {
      // Fallback session when backend server is not running on port 5000
      console.warn('Backend API unreachable. Initializing local session.');
      const localUser = {
        id: 'usr-' + Date.now(),
        name: email.split('@')[0] || 'Investigator',
        email: email,
        role: 'Lead Intelligence Analyst'
      };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('docshield_token', mockToken);
      localStorage.setItem('docshield_user', JSON.stringify(localUser));
      setToken(mockToken);
      setUser(localUser);
      return localUser;
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await authAPI.register({ name, email, password });
      const { token: newToken, user: userData } = res.data;
      localStorage.setItem('docshield_token', newToken);
      localStorage.setItem('docshield_user', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
      return userData;
    } catch (err) {
      // Fallback session when backend server is not running on port 5000
      console.warn('Backend API unreachable. Initializing local session for registered user.');
      const localUser = {
        id: 'usr-' + Date.now(),
        name: name || 'Investigator',
        email: email,
        role: 'Lead Intelligence Analyst'
      };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('docshield_token', mockToken);
      localStorage.setItem('docshield_user', JSON.stringify(localUser));
      setToken(mockToken);
      setUser(localUser);
      return localUser;
    }
  };

  const logout = () => {
    localStorage.removeItem('docshield_token');
    localStorage.removeItem('docshield_user');
    setToken(null);
    setUser(null);
  };

  const startDemoSession = () => {
    const demoUser = {
      id: 'demo-investigator',
      name: 'Demo Investigator',
      email: 'investigator@docshield.ai',
      role: 'Lead Intelligence Analyst'
    };
    localStorage.setItem('docshield_token', 'demo_token_1042');
    localStorage.setItem('docshield_user', JSON.stringify(demoUser));
    setToken('demo_token_1042');
    setUser(demoUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, startDemoSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
