import React from "react";
import { View, TouchableOpacity, ViewStyle } from "react-native";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: "default" | "elevated" | "outlined";
}

export function Card({
  children,
  className = "",
  style,
  onPress,
  variant = "default",
}: CardProps) {
  const variantStyles: Record<string, string> = {
    default: "bg-white dark:bg-dark-800",
    elevated: "bg-white dark:bg-dark-800 shadow-lg shadow-black/10",
    outlined: "bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700",
  };

  const content = (
    <View
      className={`rounded-2xl p-4 ${variantStyles[variant]} ${className}`}
      style={style}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
