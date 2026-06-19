import React from "react";
import { View, Text } from "react-native";

interface WordHighlightProps {
  spokenText: string;
  targetText: string;
  mistakes: { word: string; expected: string; type: string; position: number }[];
}

export function WordHighlight({
  spokenText,
  targetText,
  mistakes,
}: WordHighlightProps) {
  const targetWords = targetText.split(" ");
  const spokenWords = spokenText.split(" ");

  const mistakeMap = new Map<number, { type: string; expected: string }>();
  mistakes.forEach((m) => {
    mistakeMap.set(m.position, { type: m.type, expected: m.expected });
  });

  const getWordColor = (index: number, isTarget: boolean): string => {
    const mistake = mistakeMap.get(index);
    if (!mistake) return "#22c55e";

    switch (mistake.type) {
      case "mispronunciation":
        return "#f97316";
      case "omission":
        return "#ef4444";
      case "addition":
        return "#d946ef";
      case "substitution":
        return "#eab308";
      default:
        return "#94a3b8";
    }
  };

  return (
    <View className="mb-4">
      <Text className="text-dark-500 text-xs font-medium uppercase mb-2">
        Target Sentence
      </Text>
      <View className="flex-row flex-wrap bg-dark-50 dark:bg-dark-800 rounded-xl p-3 mb-3">
        {targetWords.map((word, i) => {
          const mistake = mistakeMap.get(i);
          const color = mistake ? getWordColor(i, true) : "#22c55e";
          return (
            <Text
              key={i}
              className="text-base mr-1.5 mb-0.5"
              style={{ color }}
            >
              {word}
            </Text>
          );
        })}
      </View>

      <Text className="text-dark-500 text-xs font-medium uppercase mb-2">
        Your Speech
      </Text>
      <View className="flex-row flex-wrap bg-dark-50 dark:bg-dark-800 rounded-xl p-3">
        {spokenWords.map((word, i) => {
          const color = getWordColor(i, false);
          return (
            <Text
              key={i}
              className="text-base mr-1.5 mb-0.5"
              style={{ color }}
            >
              {word}
            </Text>
          );
        })}
      </View>

      <View className="flex-row flex-wrap mt-3 gap-2">
        <View className="flex-row items-center mr-3">
          <View className="w-3 h-3 rounded-full bg-green-500 mr-1" />
          <Text className="text-dark-500 text-xs">Correct</Text>
        </View>
        <View className="flex-row items-center mr-3">
          <View className="w-3 h-3 rounded-full bg-orange-500 mr-1" />
          <Text className="text-dark-500 text-xs">Mispronounced</Text>
        </View>
        <View className="flex-row items-center mr-3">
          <View className="w-3 h-3 rounded-full bg-red-500 mr-1" />
          <Text className="text-dark-500 text-xs">Omitted</Text>
        </View>
        <View className="flex-row items-center mr-3">
          <View className="w-3 h-3 rounded-full bg-yellow-500 mr-1" />
          <Text className="text-dark-500 text-xs">Substituted</Text>
        </View>
      </View>
    </View>
  );
}
