import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface StreakIndicatorProps {
  streak: number;
  className?: string;
}

export function StreakIndicator({ streak, className = "" }: StreakIndicatorProps) {
  const getStreakColor = () => {
    if (streak >= 30) return "#d946ef";
    if (streak >= 7) return "#f97316";
    if (streak >= 3) return "#eab308";
    return "#94a3b8";
  };

  const getStreakEmoji = () => {
    if (streak >= 30) return "🔥🔥🔥";
    if (streak >= 7) return "🔥🔥";
    if (streak >= 3) return "🔥";
    return "⚡";
  };

  return (
    <View className={`flex-row items-center ${className}`}>
      <Text style={{ fontSize: 24, marginRight: 8 }}>{getStreakEmoji()}</Text>
      <View>
        <Text
          className="text-2xl font-bold"
          style={{ color: getStreakColor() }}
        >
          {streak}
        </Text>
        <Text className="text-dark-500 text-xs -mt-1">day streak</Text>
      </View>
    </View>
  );
}
