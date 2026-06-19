import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../ui/Card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: keyof typeof Ionicons.glyphMap;
  color?: string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  color = "#22c55e",
  subtitle,
  trend,
  className = "",
}: StatCardProps) {
  const trendColors = {
    up: "#22c55e",
    down: "#ef4444",
    neutral: "#94a3b8",
  };

  return (
    <Card className={className}>
      <View className="flex-row items-center justify-between">
        <View
          className="w-10 h-10 rounded-xl items-center justify-center"
          style={{ backgroundColor: color + "20" }}
        >
          <Ionicons name={icon} size={22} color={color} />
        </View>
        {trend && (
          <Ionicons
            name={trend === "up" ? "trending-up" : trend === "down" ? "trending-down" : "remove"}
            size={20}
            color={trendColors[trend]}
          />
        )}
      </View>
      <Text className="text-2xl font-bold text-dark-900 dark:text-white mt-3">
        {value}
      </Text>
      <Text className="text-dark-500 text-sm mt-0.5">{title}</Text>
      {subtitle && (
        <Text className="text-dark-400 text-xs mt-1">{subtitle}</Text>
      )}
    </Card>
  );
}
