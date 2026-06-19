import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../ui/Card";

interface SentenceCardProps {
  sentence: string;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  score?: number;
  onPress: () => void;
}

export function SentenceCard({
  sentence,
  index,
  isActive,
  isCompleted,
  score,
  onPress,
}: SentenceCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card
        className={`mb-3 border-2 ${
          isActive
            ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
            : isCompleted
            ? "border-green-300 dark:border-green-700"
            : "border-transparent"
        }`}
      >
        <View className="flex-row items-start">
          <View
            className={`w-8 h-8 rounded-full items-center justify-center mr-3 ${
              isCompleted
                ? "bg-green-500"
                : isActive
                ? "bg-primary-500"
                : "bg-dark-200 dark:bg-dark-700"
            }`}
          >
            {isCompleted ? (
              <Ionicons name="checkmark" size={18} color="#fff" />
            ) : (
              <Text className="text-white font-bold text-sm">{index + 1}</Text>
            )}
          </View>

          <View className="flex-1">
            <Text
              className={`text-base leading-5 ${
                isCompleted
                  ? "text-green-700 dark:text-green-300 line-through"
                  : "text-dark-900 dark:text-white"
              }`}
            >
              {sentence}
            </Text>

            {score !== undefined && (
              <View className="flex-row items-center mt-2">
                <Ionicons name="mic-outline" size={14} color="#22c55e" />
                <Text className="text-primary-500 text-sm ml-1 font-medium">
                  Score: {score}/100
                </Text>
              </View>
            )}
          </View>

          {isActive && (
            <Ionicons name="play-circle" size={24} color="#22c55e" />
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
}
