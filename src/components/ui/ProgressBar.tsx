import React from "react";
import { View } from "react-native";

interface ProgressBarProps {
  progress: number;
  color?: string;
  backgroundColor?: string;
  height?: number;
  showAnimation?: boolean;
  className?: string;
}

export function ProgressBar({
  progress,
  color = "#22c55e",
  backgroundColor = "#e2e8f0",
  height = 8,
  className = "",
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <View
      className={`rounded-full overflow-hidden ${className}`}
      style={{ height, backgroundColor }}
    >
      <View
        className="rounded-full"
        style={{
          width: `${clampedProgress}%`,
          height: "100%",
          backgroundColor: color,
        }}
      />
    </View>
  );
}
