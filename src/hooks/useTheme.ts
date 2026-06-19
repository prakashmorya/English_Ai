import { useSettingsStore } from "../stores/settingsStore";

export function useTheme() {
  const { settings } = useSettingsStore();

  return {
    isDark: settings.darkMode,
    colors: {
      background: settings.darkMode ? "#020617" : "#ffffff",
      card: settings.darkMode ? "#0f172a" : "#ffffff",
      text: settings.darkMode ? "#ffffff" : "#0f172a",
      textSecondary: settings.darkMode ? "#94a3b8" : "#64748b",
      border: settings.darkMode ? "#1e293b" : "#e2e8f0",
      primary: "#22c55e",
    },
  };
}
