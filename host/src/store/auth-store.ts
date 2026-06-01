import { create } from 'zustand';
import { api, setToken, removeToken, setUser } from '@/lib/auth';

interface AuthState {
  user: any | null; token: string | null; isAuthenticated: boolean; isLoading: boolean;
  login: (email: string, password: string) => Promise<void>; logout: () => void; checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, token: null, isAuthenticated: false, isLoading: true,
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { accessToken, user } = response.data;
    setToken(accessToken); setUser(user);
    set({ user, token: accessToken, isAuthenticated: true });
  },
  logout: () => { removeToken(); set({ user: null, token: null, isAuthenticated: false }); },
  checkAuth: () => {
    const token = localStorage.getItem('roadji_token'); const user = localStorage.getItem('roadji_user');
    if (token && user) set({ token, user: JSON.parse(user), isAuthenticated: true, isLoading: false });
    else set({ isLoading: false });
  },
}));
