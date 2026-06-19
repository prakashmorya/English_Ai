import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useGrammarStore } from "../../stores/grammarStore";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { GRAMMAR_MISTAKE_TYPES } from "../../utils/constants";
import { GrammarMistakeType } from "../../types/grammar";

export function GrammarCoachScreen({ navigation }: any) {
  const { currentAnalysis, analyzeText, grammarTips, isProcessing, clearAnalysis } =
    useGrammarStore();

  const [text, setText] = useState("");
  const [showTips, setShowTips] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    await analyzeText(text);
  };

  const getMistakeColor = (type: GrammarMistakeType) => {
    return GRAMMAR_MISTAKE_TYPES[type]?.color || "#64748b";
  };

  const getMistakeLabel = (type: GrammarMistakeType) => {
    return GRAMMAR_MISTAKE_TYPES[type]?.label || type;
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-dark-900 dark:text-white flex-1">
          Grammar Coach
        </Text>
        <TouchableOpacity onPress={() => setShowTips(!showTips)}>
          <Ionicons
            name={showTips ? "close-circle-outline" : "bulb-outline"}
            size={24}
            color="#eab308"
          />
        </TouchableOpacity>
      </View>

      {showTips ? (
        <ScrollView className="flex-1 px-4 py-4">
          <Text className="text-lg font-bold text-dark-900 dark:text-white mb-4">
            Grammar Tips
          </Text>
          {grammarTips.map((tip) => (
            <Card key={tip.id} className="mb-3">
              <View className="flex-row items-center mb-2">
                <Badge
                  label={tip.category.replace("_", " ")}
                  variant="info"
                  size="sm"
                />
                <Text className="text-dark-400 text-xs ml-2 capitalize">
                  {tip.difficulty}
                </Text>
              </View>
              <Text className="text-lg font-bold text-dark-900 dark:text-white mb-1">
                {tip.title}
              </Text>
              <Text className="text-dark-500 text-sm mb-3">{tip.description}</Text>
              {tip.examples.map((ex, i) => (
                <View key={i} className="mb-2">
                  <Text className="text-red-500 text-sm line-through">{ex.incorrect}</Text>
                  <Text className="text-green-500 text-sm">{ex.correct}</Text>
                  <Text className="text-dark-400 text-xs mt-0.5">{ex.explanation}</Text>
                </View>
              ))}
            </Card>
          ))}
          <View className="h-8" />
        </ScrollView>
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          <Text className="text-dark-500 text-sm mb-3">
            Write or paste a sentence to check grammar:
          </Text>

          <View className="bg-dark-50 dark:bg-dark-800 rounded-xl px-4 py-3 mb-4">
            <TextInput
              value={text}
              onChangeText={(v) => {
                setText(v);
                if (currentAnalysis) clearAnalysis();
              }}
              placeholder="Type a sentence here..."
              placeholderTextColor="#94a3b8"
              className="text-dark-900 dark:text-white text-base min-h-[80px]"
              multiline
              textAlignVertical="top"
            />
          </View>

          <Button
            title="Check Grammar"
            onPress={handleAnalyze}
            isLoading={isProcessing}
            disabled={!text.trim()}
            size="lg"
            className="mb-6"
          />

          {isProcessing ? (
            <LoadingSpinner message="Analyzing grammar..." />
          ) : currentAnalysis ? (
            <View>
              <Card className="mb-4">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-lg font-bold text-dark-900 dark:text-white">
                    Analysis
                  </Text>
                  <View
                    className="rounded-full px-3 py-1"
                    style={{
                      backgroundColor:
                        currentAnalysis.score >= 80
                          ? "#22c55e20"
                          : currentAnalysis.score >= 60
                          ? "#eab30820"
                          : "#ef444420",
                    }}
                  >
                    <Text
                      className="font-bold text-sm"
                      style={{
                        color:
                          currentAnalysis.score >= 80
                            ? "#22c55e"
                            : currentAnalysis.score >= 60
                            ? "#eab308"
                            : "#ef4444",
                      }}
                    >
                      Score: {currentAnalysis.score}
                    </Text>
                  </View>
                </View>

                <View className="mb-3">
                  <Text className="text-dark-400 text-xs mb-1">Original:</Text>
                  <View className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2">
                    <Text className="text-red-600 dark:text-red-400">
                      {currentAnalysis.original}
                    </Text>
                  </View>
                </View>

                <View className="mb-3">
                  <Text className="text-dark-400 text-xs mb-1">Corrected:</Text>
                  <View className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                    <Text className="text-green-600 dark:text-green-400">
                      {currentAnalysis.corrected}
                    </Text>
                  </View>
                </View>

                {currentAnalysis.explanation && (
                  <View className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3 mb-3">
                    <Text className="text-primary-700 dark:text-primary-300 text-sm">
                      {currentAnalysis.explanation}
                    </Text>
                  </View>
                )}
              </Card>

              {currentAnalysis.mistakes && currentAnalysis.mistakes.length > 0 && (
                <Card className="mb-4">
                  <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
                    Mistakes ({currentAnalysis.mistakes.length})
                  </Text>
                  {currentAnalysis.mistakes.map((mistake, i) => (
                    <View
                      key={i}
                      className="flex-row items-start mb-3 pb-3 border-b border-dark-100 dark:border-dark-700 last:border-b-0 last:mb-0 last:pb-0"
                    >
                      <View
                        className="w-8 h-8 rounded-full items-center justify-center mr-3"
                        style={{ backgroundColor: getMistakeColor(mistake.type) + "20" }}
                      >
                        <Text
                          className="text-xs font-bold"
                          style={{ color: getMistakeColor(mistake.type) }}
                        >
                          {i + 1}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <View className="flex-row items-center mb-1">
                          <Badge
                            label={getMistakeLabel(mistake.type)}
                            variant="info"
                            size="sm"
                          />
                        </View>
                        <Text className="text-dark-900 dark:text-white">
                          <Text className="text-red-500 line-through">{mistake.word}</Text>
                          {" → "}
                          <Text className="text-green-500">{mistake.correction}</Text>
                        </Text>
                        <Text className="text-dark-500 text-xs mt-0.5">
                          {mistake.explanation}
                        </Text>
                      </View>
                    </View>
                  ))}
                </Card>
              )}

              {currentAnalysis.suggestions && currentAnalysis.suggestions.length > 0 && (
                <Card className="mb-6 bg-accent-50 dark:bg-accent-900/20">
                  <Text className="text-accent-700 dark:text-accent-300 font-medium mb-2">
                    Suggestions
                  </Text>
                  {currentAnalysis.suggestions.map((s, i) => (
                    <Text key={i} className="text-accent-600 dark:text-accent-400 text-sm mt-1">
                      • {s}
                    </Text>
                  ))}
                </Card>
              )}

              <Button
                title="Check Another"
                onPress={() => {
                  setText("");
                  clearAnalysis();
                }}
                variant="outline"
                size="lg"
                className="mb-6"
              />
            </View>
          ) : null}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
