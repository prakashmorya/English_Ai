import React from "react";
import { View, ActivityIndicator, Text } from "react-native";

interface LoadingSpinnerProps {
  message?: string;
  size?: "small" | "large";
  fullScreen?: boolean;
  color?: string;
}

export function LoadingSpinner({
  message,
  size = "large",
  fullScreen = false,
  color = "#22c55e",
}: LoadingSpinnerProps) {
  const content = (
    <View className="items-center justify-center py-8">
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text className="text-dark-500 mt-3 text-sm">{message}</Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-dark-900">
        {content}
      </View>
    );
  }

  return content;
}
