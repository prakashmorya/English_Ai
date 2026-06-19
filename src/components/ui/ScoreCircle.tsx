import React from "react";
import { View, Text } from "react-native";
import { getScoreColor, getLevelFromScore } from "../../utils/helpers";

interface ScoreCircleProps {
  score: number;
  size?: number;
  label?: string;
  showLevel?: boolean;
  className?: string;
}

export function ScoreCircle({
  score,
  size = 100,
  label,
  showLevel = false,
  className = "",
}: ScoreCircleProps) {
  const color = getScoreColor(score);
  const level = getLevelFromScore(score);
  const strokeWidth = size * 0.08;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const center = size / 2;

  return (
    <View className={`items-center ${className}`}>
      <View style={{ width: size, height: size }}>
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: "#e2e8f0",
            position: "absolute",
          }}
        />
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: color,
            position: "absolute",
            borderLeftColor: progress > circumference / 2 ? color : "transparent",
            borderBottomColor: progress > circumference * 0.75 ? color : "transparent",
          }}
        />
        <View className="absolute inset-0 items-center justify-center">
          <Text
            className="font-bold"
            style={{ fontSize: size * 0.28, color }}
          >
            {score}
          </Text>
        </View>
      </View>
      {label && (
        <Text className="text-dark-700 dark:text-dark-300 text-sm font-medium mt-2">
          {label}
        </Text>
      )}
      {showLevel && (
        <Text className="text-dark-500 text-xs mt-0.5">{level}</Text>
      )}
    </View>
  );
}
