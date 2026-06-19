import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/authStore";

export function GuestScreen() {
  const { loginAsGuest } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      loginAsGuest();
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-white dark:bg-dark-900 items-center justify-center">
      <View className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mb-6">
        <Ionicons name="person-outline" size={48} color="#22c55e" />
      </View>
      <Text className="text-2xl font-bold text-dark-900 dark:text-white mb-2">
        Entering as Guest
      </Text>
      <Text className="text-dark-500">Setting up your practice space...</Text>
    </View>
  );
}
