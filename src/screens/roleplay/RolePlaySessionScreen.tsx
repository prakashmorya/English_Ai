import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRolePlayStore } from "../../stores/roleplayStore";
import { RolePlayScenario, RolePlayMessage } from "../../types/roleplay";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { formatRelativeTime } from "../../utils/helpers";

export function RolePlaySessionScreen({ route, navigation }: any) {
  const { scenario } = route.params as { scenario: RolePlayScenario };
  const { activeSession, startSession, sendMessage, completeSession, isProcessing } =
    useRolePlayStore();

  const [inputText, setInputText] = useState("");
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    startSession(scenario);
  }, [scenario]);

  useEffect(() => {
    if (activeSession?.messages.length) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 200);
    }
  }, [activeSession?.messages.length]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const text = inputText.trim();
    setInputText("");
    await sendMessage(text);
  };

  const handleComplete = () => {
    completeSession();
    navigation.goBack();
  };

  if (!activeSession) return null;

  const renderMessage = ({ item }: { item: RolePlayMessage }) => {
    const isUser = item.role === "user";
    const isAi = item.role === "ai";
    const isSystem = item.role === "system";

    if (isSystem) {
      return (
        <View className="items-center px-4 mb-4">
          <View className="bg-dark-100 dark:bg-dark-800 rounded-xl px-4 py-2 max-w-sm">
            <Text className="text-dark-500 text-xs text-center">
              {item.content}
            </Text>
          </View>
        </View>
      );
    }

    return (
      <View className={`flex-row ${isUser ? "justify-end" : "justify-start"} mb-3 px-4`}>
        <View className="max-w-[80%]">
          {isAi && (
            <View className="flex-row items-center mb-1">
              <View className="w-6 h-6 rounded-full bg-primary-500 items-center justify-center mr-2">
                <Ionicons name="person" size={14} color="#fff" />
              </View>
              <Text className="text-primary-500 text-xs font-medium">AI Coach</Text>
            </View>
          )}

          <View
            className={`rounded-2xl px-4 py-3 ${
              isUser
                ? "bg-primary-500 rounded-tr-md"
                : "bg-dark-100 dark:bg-dark-800 rounded-tl-md"
            }`}
          >
            <Text
              className={`text-base ${
                isUser ? "text-white" : "text-dark-900 dark:text-white"
              }`}
            >
              {item.content}
            </Text>
          </View>

          {item.feedback && (
            <View className="mt-1 bg-yellow-50 dark:bg-yellow-900/30 rounded-xl p-2">
              <Text className="text-yellow-700 dark:text-yellow-300 text-xs">
                {item.feedback}
              </Text>
            </View>
          )}

          {item.hints && item.hints.length > 0 && isAi && (
            <View className="mt-1 bg-blue-50 dark:bg-blue-900/30 rounded-xl p-2">
              <Text className="text-blue-600 dark:text-blue-400 text-xs font-medium">
                Try using: {item.hints.join(", ")}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-lg font-bold text-dark-900 dark:text-white">
            {activeSession.scenarioId.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </Text>
          <Text className="text-dark-500 text-xs">
            Step {activeSession.currentStep + 1} of {activeSession.totalSteps}
          </Text>
        </View>
        <View className="bg-dark-100 dark:bg-dark-800 rounded-full px-3 py-1">
          <Text className="text-dark-700 dark:text-dark-300 text-sm font-bold">
            {activeSession.score}/100
          </Text>
        </View>
      </View>

      {activeSession.isComplete ? (
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mb-4">
            <Ionicons name="checkmark-circle" size={48} color="#22c55e" />
          </View>
          <Text className="text-2xl font-bold text-dark-900 dark:text-white mb-2">
            Session Complete!
          </Text>
          <Text className="text-dark-500 text-center mb-6">
            Great job! You've completed this role-play scenario.
          </Text>
          <Card className="w-full mb-6">
            <Text className="text-dark-400 text-xs mb-1">Your Score</Text>
            <Text className="text-4xl font-bold text-primary-500">
              {activeSession.score}/100
            </Text>
            <View className="flex-row justify-between mt-3 pt-3 border-t border-dark-100 dark:border-dark-700">
              <View className="items-center">
                <Text className="text-dark-400 text-xs">Steps</Text>
                <Text className="text-dark-900 dark:text-white font-bold">
                  {activeSession.completedSteps}/{activeSession.totalSteps}
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-dark-400 text-xs">Duration</Text>
                <Text className="text-dark-900 dark:text-white font-bold">
                  {activeSession.messages.filter((m) => m.role === "user").length} exchanges
                </Text>
              </View>
            </View>
          </Card>
          <Button title="Done" onPress={handleComplete} size="lg" className="w-full" />
        </View>
      ) : (
        <>
          <FlatList
            ref={flatListRef}
            data={activeSession.messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            contentContainerStyle={{ paddingVertical: 16 }}
            showsVerticalScrollIndicator={false}
          />

          <View className="flex-row items-center px-4 py-3 border-t border-dark-100 dark:border-dark-800">
            <View className="flex-1 bg-dark-50 dark:bg-dark-800 rounded-2xl px-4 mr-2">
              <TextInput
                value={inputText}
                onChangeText={setInputText}
                placeholder="Type your response..."
                placeholderTextColor="#94a3b8"
                className="py-3 text-dark-900 dark:text-white text-base"
                editable={!isProcessing}
                onSubmitEditing={handleSend}
              />
            </View>
            <TouchableOpacity
              onPress={handleSend}
              disabled={!inputText.trim() || isProcessing}
              className="bg-primary-500 rounded-full p-3"
            >
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {activeSession.currentStep >= activeSession.totalSteps - 1 && (
            <View className="px-4 pb-4">
              <Button
                title="Complete Session"
                onPress={handleComplete}
                variant="secondary"
                size="md"
                className="w-full"
              />
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}
