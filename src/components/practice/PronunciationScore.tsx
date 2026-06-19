import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ScoreCircle } from "../ui/ScoreCircle";
import { PronunciationFeedback } from "../../types/chat";

interface PronunciationScoreProps {
  feedback: PronunciationFeedback;
}

export function PronunciationScoreView({ feedback }: PronunciationScoreProps) {
  return (
    <View className="bg-white dark:bg-dark-800 rounded-2xl p-5 mb-4">
      <Text className="text-lg font-bold text-dark-900 dark:text-white mb-4 text-center">
        Pronunciation Analysis
      </Text>

      <View className="flex-row justify-around mb-6">
        <ScoreCircle score={feedback.score} size={80} label="Overall" />
        <ScoreCircle score={feedback.fluency} size={70} label="Fluency" />
        <ScoreCircle score={feedback.accuracy} size={70} label="Accuracy" />
      </View>

      {feedback.mistakes && feedback.mistakes.length > 0 && (
        <View className="mb-4">
          <Text className="text-dark-700 dark:text-dark-300 font-medium mb-2">
            Mistakes Found:
          </Text>
          {feedback.mistakes.map((mistake, i) => (
            <View
              key={i}
              className="flex-row items-center bg-red-50 dark:bg-red-900/20 rounded-xl p-3 mb-2"
            >
              <Ionicons name="close-circle" size={18} color="#ef4444" />
              <View className="ml-2 flex-1">
                <Text className="text-red-700 dark:text-red-300 font-medium">
                  "{mistake.word}" → "{mistake.expected}"
                </Text>
                <Text className="text-red-500 text-xs capitalize">
                  {mistake.type}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {feedback.suggestions && feedback.suggestions.length > 0 && (
        <View className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
          <Text className="text-primary-700 dark:text-primary-300 font-medium mb-1">
            Suggestions:
          </Text>
          {feedback.suggestions.map((s, i) => (
            <Text key={i} className="text-primary-600 dark:text-primary-400 text-sm mt-0.5">
              • {s}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
