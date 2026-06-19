import { create } from "zustand";
import { User, AuthMethod } from "../types/auth";
import { generateId, getTodayDate } from "../utils/helpers";
import { Storage } from "../utils/storage";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  clearError: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (email: string, _password: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((r) => setTimeout(r, 800));
      const user: User = {
        id: generateId(),
        email,
        name: email.split("@")[0],
        authMethod: "email",
        isPremium: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
      await Storage.setUser(user);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: "Login failed. Please try again.", isLoading: false });
    }
  },

  register: async (email: string, _password: string, name: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((r) => setTimeout(r, 800));
      const user: User = {
        id: generateId(),
        email,
        name,
        authMethod: "email",
        isPremium: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
      await Storage.setUser(user);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: "Registration failed. Please try again.", isLoading: false });
    }
  },

  loginWithGoogle: async () => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((r) => setTimeout(r, 1000));
      const user: User = {
        id: generateId(),
        email: "google_user@example.com",
        name: "Google User",
        authMethod: "google",
        isPremium: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
      await Storage.setUser(user);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: "Google sign-in failed.", isLoading: false });
    }
  },

  loginAsGuest: async () => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((r) => setTimeout(r, 500));
      const user: User = {
        id: generateId(),
        name: "Guest",
        authMethod: "guest",
        isPremium: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
      await Storage.setUser(user);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: "Guest login failed.", isLoading: false });
    }
  },

  logout: async () => {
    await Storage.removeUser();
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const user = await Storage.getUser();
      if (user) {
        set({ user: user as User, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  clearError: () => set({ error: null }),

  updateProfile: async (data: Partial<User>) => {
    const currentUser = get().user;
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    await Storage.setUser(updated);
    set({ user: updated });
  },
}));
