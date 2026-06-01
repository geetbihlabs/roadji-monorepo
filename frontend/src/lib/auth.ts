export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('roadji_token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('roadji_token', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('roadji_token');
  localStorage.removeItem('roadji_user');
};

export const getUser = (): any | null => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('roadji_user');
  return user ? JSON.parse(user) : null;
};

export const setUser = (user: any): void => {
  localStorage.setItem('roadji_user', JSON.stringify(user));
};
