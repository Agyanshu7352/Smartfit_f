/**
 * SmartFit Designer — Auth Context
 * Provides authentication state & methods to the entire app
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiPost, apiGet, setTokens, clearTokens, getToken } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);  // true while checking stored token

  // ── Fetch current user from /auth/me ─────────────────────
  const fetchUser = useCallback(async () => {
    try {
      const data = await apiGet('/auth/me');
      setUser(data);
      return data;
    } catch {
      clearTokens();
      setUser(null);
      return null;
    }
  }, []);

  // ── On mount: rehydrate session from stored token ────────
  useEffect(() => {
    const token = getToken();
    if (token) {
      fetchUser().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [fetchUser]);

  // ── Login ────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const data = await apiPost('/auth/login', { email, password }, { auth: false });
    setTokens(data.access_token, data.refresh_token);
    setUser(data.user);
    return data.user;
  }, []);

  // ── Register ─────────────────────────────────────────────
  const register = useCallback(async ({ email, password, first_name, last_name }) => {
    const data = await apiPost('/auth/register', { email, password, first_name, last_name }, { auth: false });
    setTokens(data.access_token, data.refresh_token);
    setUser(data.user);
    return data.user;
  }, []);

  // ── Logout ───────────────────────────────────────────────
  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    fetchUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

export default AuthContext;
