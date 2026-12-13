import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import AuthContext from './auth-context';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('reusehub_user'));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('reusehub_token')));

  const logout = useCallback(() => {
    localStorage.removeItem('reusehub_token');
    localStorage.removeItem('reusehub_user');
    setUser(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('reusehub_token');
    if (!token) return;
    api
      .get('/auth/me')
      .then(({ data }) => setUser(data.data))
      .catch(logout)
      .finally(() => setLoading(false));
  }, [logout]);

  const login = (data) => {
    localStorage.setItem('reusehub_token', data.token);
    localStorage.setItem('reusehub_user', JSON.stringify(data.user));
    setUser(data.user);
  };
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
}
