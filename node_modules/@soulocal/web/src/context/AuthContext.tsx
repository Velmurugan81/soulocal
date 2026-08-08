import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN';
  phone?: string;
  avatarUrl?: string;
  customerProfile?: any;
  vendor?: any;
  driverProfile?: any;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  demoLogin: (role: 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('soulocal_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get('/auth/me');
        if (res.data.success) {
          setUser(res.data.data);
        } else {
          logout();
        }
      } catch (err) {
        console.error('Failed to fetch authenticated user:', err);
        logout();
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, [token]);

  const login = async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      const { token: newToken, refreshToken, user: userData } = res.data.data;
      localStorage.setItem('soulocal_token', newToken);
      localStorage.setItem('soulocal_refresh_token', refreshToken);
      setToken(newToken);
      setUser(userData);
    } else {
      throw new Error(res.data.error || 'Login failed');
    }
  };

  const register = async (data: any) => {
    const res = await api.post('/auth/register', data);
    if (res.data.success) {
      const { token: newToken, refreshToken, user: userData } = res.data.data;
      localStorage.setItem('soulocal_token', newToken);
      localStorage.setItem('soulocal_refresh_token', refreshToken);
      setToken(newToken);
      setUser(userData);
    } else {
      throw new Error(res.data.error || 'Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('soulocal_token');
    localStorage.removeItem('soulocal_refresh_token');
    setToken(null);
    setUser(null);
  };

  const demoLogin = async (role: 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN') => {
    const demoCredentials = {
      ADMIN: { email: 'admin@soulocal.com', password: 'admin123' },
      VENDOR: { email: 'freshmart@soulocal.com', password: 'password123' },
      DRIVER: { email: 'driver.karthik@soulocal.com', password: 'password123' },
      CUSTOMER: { email: 'customer.deepak@soulocal.com', password: 'password123' },
    };

    const creds = demoCredentials[role];
    await login(creds.email, creds.password);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, demoLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
