import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  token: string | undefined;
  setToken: (token: string) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: undefined,
      setToken: (token) => set({ token }),
      logout: () => set({ token: undefined }),
    }),
    { name: 'ewoksweb-auth' },
  ),
);

export default useAuthStore;
