import axios from 'axios';

import useAuthStore from '../store/useAuthStore';

export const baseUrl = import.meta.env.VITE_SERVER_URL as string;

export const apiSuffix = import.meta.env.VITE_SERVER_API_SUFFIX as string;

export const client = axios.create({
  baseURL: (baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl) + apiSuffix,
});

client.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState();
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(undefined, (reason: unknown) => {
  // An expired token sends the user back to the login page
  if (axios.isAxiosError(reason) && reason.response?.status === 401) {
    useAuthStore.getState().logout();
  }
  throw reason;
});
