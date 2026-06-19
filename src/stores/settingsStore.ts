import { create } from "zustand";
import { Storage } from "../utils/storage";

interface AppSettings {
  darkMode: boolean;
  soundEnabled: boolean;
  voiceSpeed: number;
  autoListen: boolean;
  showTranslation: boolean;
  hapticFeedback: boolean;
  notificationsEnabled: boolean;
  dailyReminder: boolean;
  reminderTime: string;
  aiBackend: "ollama" | "openai";
  ollamaHost: string;
  ollamaModel: string;
  openaiApiKey: string;
  openaiModel: string;
}

interface SettingsStore {
  settings: AppSettings;
  isLoading: boolean;

  loadSettings: () => Promise<void>;
  updateSettings: (updates: Partial<AppSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
}

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  soundEnabled: true,
  voiceSpeed: 0.8,
  autoListen: true,
  showTranslation: true,
  hapticFeedback: true,
  notificationsEnabled: true,
  dailyReminder: true,
  reminderTime: "09:00",
  aiBackend: "ollama",
  ollamaHost: "http://localhost:11434",
  ollamaModel: "mistral",
  openaiApiKey: "",
  openaiModel: "gpt-4",
};

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  isLoading: true,

  loadSettings: async () => {
    try {
      const saved = await Storage.getSettings();
      if (saved) {
        set({ settings: { ...DEFAULT_SETTINGS, ...(saved as AppSettings) }, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  updateSettings: async (updates: Partial<AppSettings>) => {
    const current = get().settings;
    const updated = { ...current, ...updates };
    set({ settings: updated });
    await Storage.setSettings(updated);
  },

  resetSettings: async () => {
    set({ settings: DEFAULT_SETTINGS });
    await Storage.setSettings(DEFAULT_SETTINGS);
  },
}));
