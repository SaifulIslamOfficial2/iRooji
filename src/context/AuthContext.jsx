import React, { createContext, useContext, useState } from 'react';
import api from '../utils/api';
import { signInWithGoogle, firebaseSignOut } from '../utils/firebase';

// Safe default so any component accidentally rendered outside <AuthProvider>
// (e.g. during a Fast Refresh edge-case) fails loudly in the console instead
// of crashing the whole tree with "Cannot read properties of null".
const AUTH_DEFAULT = {
  user: null,
  loading: false,
  login: async () => { throw new Error('useAuth() used outside <AuthProvider>'); },
  register: async () => { throw new Error('useAuth() used outside <AuthProvider>'); },
  googleLogin: async () => { throw new Error('useAuth() used outside <AuthProvider>'); },
  logout: async () => {},
  updateUser: () => {},
};

const AuthContext = createContext(AUTH_DEFAULT);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password, phone) => {
    const payload = phone ? { phone, password } : { email, password };
    const { data } = await api.post('/auth/login', payload);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (formData) => {
    const { data } = await api.post('/auth/register', formData);
    // Email verification pending হলে token আসে না —
    // তখন account-এ login করানো হয় না, শুধু message দেখানো হয়
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
    }
    return data;
  };

  /**
   * Google login via Firebase popup.
   * - role is only sent for NEW users (null means "let backend handle it")
   * - If backend returns isNew=true the caller (Login page) lets
   *   GoogleCallback redirect to /select-role — we DON'T store anything yet.
   * - For returning users: store and return as normal.
   */
  const googleLogin = async (role = null) => {
    setLoading(true);
    try {
      const { idToken } = await signInWithGoogle();
      const payload = { idToken };
      if (role) payload.role = role;

      const { data } = await api.post('/auth/google/firebase', payload);

      // Always store token — new or returning user
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return data;
    } catch (err) {
      console.error('Google login error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try { await firebaseSignOut(); } catch (_) {}
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateUser = (updated) => {
    const merged = { ...(user || {}), ...updated };
    localStorage.setItem('user', JSON.stringify(merged));
    setUser(merged);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
