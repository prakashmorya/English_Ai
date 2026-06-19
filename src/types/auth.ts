export type AuthMethod = "email" | "google" | "guest";

export interface User {
  id: string;
  email?: string;
  name: string;
  avatar?: string;
  authMethod: AuthMethod;
  isPremium: boolean;
  premiumExpiry?: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}
