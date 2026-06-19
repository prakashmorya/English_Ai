import React from "react";
import { View, Text, Image } from "react-native";
import { getInitials } from "../../utils/helpers";

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Avatar({
  name,
  imageUrl,
  size = "md",
  className = "",
}: AvatarProps) {
  const sizeStyles: Record<string, { size: number; text: string }> = {
    sm: { size: 32, text: "text-xs" },
    md: { size: 44, text: "text-sm" },
    lg: { size: 56, text: "text-lg" },
    xl: { size: 72, text: "text-2xl" },
  };

  const { size: dim, text } = sizeStyles[size];

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        className={`rounded-full ${className}`}
        style={{ width: dim, height: dim }}
      />
    );
  }

  return (
    <View
      className={`rounded-full bg-primary-500 items-center justify-center ${className}`}
      style={{ width: dim, height: dim }}
    >
      <Text className={`${text} text-white font-bold`}>
        {getInitials(name)}
      </Text>
    </View>
  );
}
