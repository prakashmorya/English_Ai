import React from "react";
import { View, Text } from "react-native";

interface BadgeProps {
  label: string;
  variant?: "success" | "warning" | "error" | "info" | "premium" | "default";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  label,
  variant = "default",
  size = "sm",
  className = "",
}: BadgeProps) {
  const variantStyles: Record<string, string> = {
    success: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
    error: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
    info: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    premium: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300",
    default: "bg-dark-100 text-dark-700 dark:bg-dark-700 dark:text-dark-300",
  };

  const sizeStyles: Record<string, string> = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <View
      className={`rounded-full self-start ${size === "sm" ? "px-2 py-0.5" : "px-3 py-1"} bg-opacity-20 ${variantStyles[variant].split(" ")[0]} ${variantStyles[variant].split(" ")[2]} ${className}`}
    >
      <Text className={`font-medium ${sizeStyles[size]} ${variantStyles[variant].split(" ")[1]} ${variantStyles[variant].split(" ")[3]}`}>
        {label}
      </Text>
    </View>
  );
}
