import { create } from 'zustand';
import { api } from '@/lib/api';
import { setToken, removeToken, setUser } from '@/lib/auth';

interface User {
  _id: string;
  email: string;
  name: string;
  phone: string;
  role: 'CUSTOMER' | 'HOST' | 'ADMIN';
  avatar?: string;
  isVerified: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; phone: string; password: string; role: 'CUSTOMER' | 'HOST' }) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { accessToken, user } = response.data;
    setToken(accessToken);
    setUser(user);
    set({ user, token: accessToken, isAuthenticated: true });
  },

  register: async (data) => {
    const response = await api.post('/auth/register', data);
    const { accessToken, user } = response.data;
    setToken(accessToken);
    setUser(user);
    set({ user, token: accessToken, isAuthenticated: true });
  },

  logout: () => {
    removeToken();
    set({ user: null, token: null, isAuthenticated: false });
  },

  checkAuth: () => {
    const token = localStorage.getItem('roadji_token');
    const user = localStorage.getItem('roadji_user');
    if (token && user) {
      set({ token, user: JSON.parse(user), isAuthenticated: true, isLoading: false });
    } else {
      set({ isLoading: false });
    }
  },
}));
