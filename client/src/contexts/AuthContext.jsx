import { createContext, useContext, useEffect, useState } from 'react';
import * as authApi from '../api/authApi.js';

const AuthContext = createContext();

const AUTH_STORAGE_KEY = 'arcade_arena_auth';

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
    isAuthenticated: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAuth({ ...parsed, isAuthenticated: !!parsed.token });
      } catch {
        // ignore
      }
    }
  }, []);

  const login = async (email, password) => {
    const result = await authApi.login(email, password);
    const newAuth = {
      user: result.user,
      token: result.token,
      isAuthenticated: true,
    };
      setAuth(newAuth);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newAuth));
  };

  const register = async (email, password, username) => {
    const result = await authApi.register(email, password, username);
    const newAuth = {
      user: result.user,
      token: result.token,
      isAuthenticated: true,
    };
    setAuth(newAuth);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newAuth));
  };

  const logout = () => {
    setAuth({ user: null, token: null, isAuthenticated: false });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const value = {
    ...auth,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
