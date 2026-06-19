import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "./constants";

export const Storage = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
    }
  },

  async clear(): Promise<void> {
    try {
      const keys = Object.values(STORAGE_KEYS);
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  },

  async getUser(): Promise<unknown> {
    return Storage.get(STORAGE_KEYS.USER);
  },

  async setUser(user: unknown): Promise<void> {
    return Storage.set(STORAGE_KEYS.USER, user);
  },

  async removeUser(): Promise<void> {
    return Storage.remove(STORAGE_KEYS.USER);
  },

  async getConversations(): Promise<unknown> {
    return Storage.get(STORAGE_KEYS.CONVERSATIONS);
  },

  async setConversations(conversations: unknown): Promise<void> {
    return Storage.set(STORAGE_KEYS.CONVERSATIONS, conversations);
  },

  async getProgress(): Promise<unknown> {
    return Storage.get(STORAGE_KEYS.PROGRESS);
  },

  async setProgress(progress: unknown): Promise<void> {
    return Storage.set(STORAGE_KEYS.PROGRESS, progress);
  },

  async getSettings(): Promise<unknown> {
    return Storage.get(STORAGE_KEYS.SETTINGS);
  },

  async setSettings(settings: unknown): Promise<void> {
    return Storage.set(STORAGE_KEYS.SETTINGS, settings);
  },
};
