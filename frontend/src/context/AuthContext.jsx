import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { getAuthToken, setAuthToken } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(getAuthToken()));

  useEffect(() => {
    let mounted = true;
    async function loadUser() {
      if (!getAuthToken()) {
        setBooting(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        if (mounted) setUser(data.user);
      } catch (_error) {
        setAuthToken('');
        if (mounted) setUser(null);
      } finally {
        if (mounted) setBooting(false);
      }
    }
    loadUser();
    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo(() => ({
    user,
    booting,
    async login(email, password) {
      const { data } = await api.post('/auth/login', { email, password });
      setAuthToken(data.token);
      setUser(data.user);
      return data.user;
    },
    logout() {
      setAuthToken('');
      setUser(null);
    },
    hasPermission(permission) {
      return Boolean(user?.permissions?.includes(permission));
    }
  }), [user, booting]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
