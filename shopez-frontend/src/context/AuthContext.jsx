import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => JSON.parse(localStorage.getItem('shopez_user') || 'null'));
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const login = async (email, password) => {
    setLoading(true); setError('');
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('shopez_token', data.token);
      localStorage.setItem('shopez_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    } finally { setLoading(false); }
  };

  const register = async (name, email, password) => {
    setLoading(true); setError('');
    try {
      const { data } = await API.post('/auth/register', { name, email, password });
      localStorage.setItem('shopez_token', data.token);
      localStorage.setItem('shopez_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Registration failed');
      throw err;
    } finally { setLoading(false); }
  };

  const logout = () => {
    localStorage.removeItem('shopez_token');
    localStorage.removeItem('shopez_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
