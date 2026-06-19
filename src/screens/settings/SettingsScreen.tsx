import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/authStore";
import { useSettingsStore } from "../../stores/settingsStore";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { PremiumBadge } from "../../components/premium/PremiumBadge";
import { Button } from "../../components/ui/Button";
import { APP_VERSION } from "../../utils/constants";

export function SettingsScreen({ navigation }: any) {
  const { user, logout } = useAuthStore();
  const { settings, updateSettings } = useSettingsStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-50 dark:bg-dark-950">
      <ScrollView className="flex-1">
        <View className="bg-white dark:bg-dark-900 px-4 pt-4 pb-6">
          <View className="flex-row items-center">
            <Avatar name={user?.name || "You"} size="xl" />
            <View className="ml-4">
              <View className="flex-row items-center">
                <Text className="text-xl font-bold text-dark-900 dark:text-white">
                  {user?.name || "Learner"}
                </Text>
                <PremiumBadge isPremium={!!user?.isPremium} size="sm" className="ml-2" />
              </View>
              {user?.email && (
                <Text className="text-dark-500 text-sm">{user.email}</Text>
              )}
              <Text className="text-dark-400 text-xs mt-1 capitalize">
                {user?.authMethod} account
              </Text>
            </View>
          </View>
        </View>

        <View className="px-4 pt-4">
          <Text className="text-sm font-bold text-dark-500 uppercase tracking-wider mb-3">
            Preferences
          </Text>

          <Card className="mb-3">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1">
                <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                  <Ionicons
                    name={settings.darkMode ? "moon" : "sunny"}
                    size={22}
                    color="#64748b"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-dark-900 dark:text-white font-medium">Dark Mode</Text>
                  <Text className="text-dark-400 text-xs">Toggle dark theme</Text>
                </View>
              </View>
              <Switch
                value={settings.darkMode}
                onValueChange={(v) => updateSettings({ darkMode: v })}
                trackColor={{ false: "#e2e8f0", true: "#22c55e" }}
                thumbColor="#fff"
              />
            </View>

            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1">
                <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                  <Ionicons name="volume-high" size={22} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-dark-900 dark:text-white font-medium">Sound Effects</Text>
                  <Text className="text-dark-400 text-xs">Play sounds for actions</Text>
                </View>
              </View>
              <Switch
                value={settings.soundEnabled}
                onValueChange={(v) => updateSettings({ soundEnabled: v })}
                trackColor={{ false: "#e2e8f0", true: "#22c55e" }}
                thumbColor="#fff"
              />
            </View>

            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1">
                <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                  <Ionicons name="mic-outline" size={22} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-dark-900 dark:text-white font-medium">Auto-Listen</Text>
                  <Text className="text-dark-400 text-xs">Auto-detect when you speak</Text>
                </View>
              </View>
              <Switch
                value={settings.autoListen}
                onValueChange={(v) => updateSettings({ autoListen: v })}
                trackColor={{ false: "#e2e8f0", true: "#22c55e" }}
                thumbColor="#fff"
              />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                  <Ionicons name="language-outline" size={22} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-dark-900 dark:text-white font-medium">Show Translations</Text>
                  <Text className="text-dark-400 text-xs">Display sentence translations</Text>
                </View>
              </View>
              <Switch
                value={settings.showTranslation}
                onValueChange={(v) => updateSettings({ showTranslation: v })}
                trackColor={{ false: "#e2e8f0", true: "#22c55e" }}
                thumbColor="#fff"
              />
            </View>
          </Card>
        </View>

        <View className="px-4 pt-2">
          <Text className="text-sm font-bold text-dark-500 uppercase tracking-wider mb-3">
            AI Settings
          </Text>

          <Card className="mb-3">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1">
                <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                  <Ionicons name="server-outline" size={22} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-dark-900 dark:text-white font-medium">AI Backend</Text>
                  <Text className="text-dark-400 text-xs">
                    {settings.aiBackend === "ollama" ? "Local (Ollama)" : "OpenAI"}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={() =>
                  updateSettings({
                    aiBackend: settings.aiBackend === "ollama" ? "openai" : "ollama",
                  })
                }
                className={`rounded-full px-3 py-1 ${
                  settings.aiBackend === "ollama"
                    ? "bg-primary-100 dark:bg-primary-900/40"
                    : "bg-accent-100 dark:bg-accent-900/40"
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    settings.aiBackend === "ollama"
                      ? "text-primary-600"
                      : "text-accent-600"
                  }`}
                >
                  {settings.aiBackend === "ollama" ? "Ollama" : "OpenAI"}
                </Text>
              </TouchableOpacity>
            </View>

            {settings.aiBackend === "ollama" && (
              <View className="bg-dark-50 dark:bg-dark-800 rounded-xl p-3">
                <Text className="text-dark-500 text-xs mb-1">Ollama Host</Text>
                <Text className="text-dark-900 dark:text-white text-sm font-medium">
                  {settings.ollamaHost}
                </Text>
                <Text className="text-dark-500 text-xs mt-2">Model</Text>
                <Text className="text-dark-900 dark:text-white text-sm font-medium">
                  {settings.ollamaModel}
                </Text>
              </View>
            )}
          </Card>

          <Text className="text-sm font-bold text-dark-500 uppercase tracking-wider mb-3 mt-2">
            Account
          </Text>

          <Card className="mb-3">
            <TouchableOpacity
              onPress={() => navigation.navigate("Premium")}
              className="flex-row items-center mb-4 pb-4 border-b border-dark-100 dark:border-dark-700"
            >
              <View className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-900/40 items-center justify-center mr-3">
                <Ionicons name={"trophy" as any} size={22} color="#d946ef" />
              </View>
              <View className="flex-1">
                <Text className="text-dark-900 dark:text-white font-medium">
                  {user?.isPremium ? "Premium Member" : "Upgrade to Premium"}
                </Text>
                <Text className="text-dark-400 text-xs">
                  {user?.isPremium ? "Enjoy all features" : "Unlock unlimited conversations"}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center mb-4 pb-4 border-b border-dark-100 dark:border-dark-700">
              <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                <Ionicons name="download-outline" size={22} color="#64748b" />
              </View>
              <View className="flex-1">
                <Text className="text-dark-900 dark:text-white font-medium">Export Data</Text>
                <Text className="text-dark-400 text-xs">Download your progress</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center mb-4 pb-4 border-b border-dark-100 dark:border-dark-700">
              <View className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 items-center justify-center mr-3">
                <Ionicons name="trash-outline" size={22} color="#ef4444" />
              </View>
              <View className="flex-1">
                <Text className="text-red-500 font-medium">Delete Account</Text>
                <Text className="text-dark-400 text-xs">Permanently delete all data</Text>
              </View>
            </TouchableOpacity>

            <Button
              title="Logout"
              onPress={handleLogout}
              variant="danger"
              size="md"
              className="w-full"
            />
          </Card>
        </View>

        <View className="items-center py-6">
          <Text className="text-dark-400 text-xs">
            AI English Speaking Coach v{APP_VERSION}
          </Text>
          <Text className="text-dark-400 text-xs mt-1">
            Powered by Ollama / OpenAI
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
