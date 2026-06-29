import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { currentUser } from '../data/mockData';

// In production replace mock logic with real authApi calls.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate session from localStorage on first load
  useEffect(() => {
    const stored = localStorage.getItem('praesta_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* corrupted */ }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async ({ email, password }) => {
    // Mock: accept any credentials and return the demo user
    // Replace with: const { data } = await authApi.login({ email, password });
    if (!email || !password) throw new Error('Credenziali mancanti');
    const loggedIn = { ...currentUser, email };
    localStorage.setItem('praesta_user', JSON.stringify(loggedIn));
    localStorage.setItem('praesta_token', 'mock-jwt-token');
    setUser(loggedIn);
    return loggedIn;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    // Mock: create a user session immediately
    // Replace with: const { data } = await authApi.register({ name, email, password });
    if (!name || !email || !password) throw new Error('Tutti i campi sono obbligatori');
    const newUser = { ...currentUser, id: 'new-' + Date.now(), name, email, avatar: null };
    localStorage.setItem('praesta_user', JSON.stringify(newUser));
    localStorage.setItem('praesta_token', 'mock-jwt-token');
    setUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('praesta_user');
    localStorage.removeItem('praesta_token');
    setUser(null);
  }, []);

  const updateUser = useCallback((partial) => {
    setUser(prev => {
      const updated = { ...prev, ...partial };
      localStorage.setItem('praesta_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
