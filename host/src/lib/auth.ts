export const getToken = (): string | null => typeof window !== 'undefined' ? localStorage.getItem('roadji_token') : null;
export const setToken = (token: string) => localStorage.setItem('roadji_token', token);
export const removeToken = () => { localStorage.removeItem('roadji_token'); localStorage.removeItem('roadji_user'); };
export const getUser = (): any | null => { const u = localStorage.getItem('roadji_user'); return u ? JSON.parse(u) : null; };
export const setUser = (user: any) => localStorage.setItem('roadji_user', JSON.stringify(user));
