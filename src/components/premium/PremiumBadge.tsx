import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface PremiumBadgeProps {
  isPremium: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function PremiumBadge({
  isPremium,
  size = "sm",
  className = "",
}: PremiumBadgeProps) {
  if (!isPremium) return null;

  const iconSize = size === "sm" ? 14 : 18;
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <View
      className={`flex-row items-center bg-accent-100 dark:bg-accent-900/40 rounded-full px-2 py-0.5 ${className}`}
    >
      <Ionicons name={"trophy" as any} size={iconSize} color="#d946ef" />
      <Text className={`${textSize} font-bold text-accent-600 dark:text-accent-400 ml-1`}>
        PRO
      </Text>
    </View>
  );
}
