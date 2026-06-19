import "react-native-gesture-handler";
import "./global.css";
import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useAuthStore } from "./src/stores/authStore";
import { useSettingsStore } from "./src/stores/settingsStore";
import { useProgressStore } from "./src/stores/progressStore";
import { useChatStore } from "./src/stores/chatStore";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { LoadingSpinner } from "./src/components/ui/LoadingSpinner";
import { ErrorBoundary } from "./src/components/ErrorBoundary";

export default function App() {
  const { loadUser, isLoading: authLoading } = useAuthStore();
  const { loadSettings, settings } = useSettingsStore();
  const { loadProgress } = useProgressStore();
  const { loadConversations } = useChatStore();

  useEffect(() => {
    const init = async () => {
      try {
        await loadSettings();
        await loadUser();
        await loadProgress();
        await loadConversations();
      } catch (err) {
        console.error("App init error:", err);
      }
    };
    init();
  }, []);

  if (authLoading) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <LoadingSpinner fullScreen message="Loading..." />
      </GestureHandlerRootView>
    );
  }

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <StatusBar
            style={settings?.darkMode ? "light" : "dark"}
            backgroundColor={settings?.darkMode ? "#020617" : "#ffffff"}
          />
          <AppNavigator />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
