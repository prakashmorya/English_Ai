import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ChatMessage } from "../../types/chat";
import { formatRelativeTime } from "../../utils/helpers";
import { textToSpeech } from "../../api/tts";

interface ChatBubbleProps {
  message: ChatMessage;
  onPlayAudio?: (uri: string) => void;
  onSpeak?: (text: string) => void;
}

export function ChatBubble({ message, onPlayAudio, onSpeak }: ChatBubbleProps) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";

  return (
    <View className={`flex-row ${isUser ? "justify-end" : "justify-start"} mb-3 px-4`}>
      <View className="max-w-[80%]">
        <View
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-primary-500 rounded-tr-md"
              : "bg-dark-100 dark:bg-dark-800 rounded-tl-md"
          }`}
        >
          <Text
            className={`text-base leading-5 ${
              isUser ? "text-white" : "text-dark-900 dark:text-white"
            }`}
          >
            {message.content}
          </Text>

          {message.pronunciationScore !== undefined && (
            <View className="flex-row items-center mt-2 pt-2 border-t border-white/20">
              <Ionicons name="mic-outline" size={14} color={isUser ? "#fff" : "#94a3b8"} />
              <Text className={`text-xs ml-1 ${isUser ? "text-white/80" : "text-dark-500"}`}>
                Score: {message.pronunciationScore}/100
              </Text>
            </View>
          )}
        </View>

        <View className={`flex-row items-center mt-1 ${isUser ? "justify-end" : "justify-start"}`}>
          <Text className="text-dark-400 text-xs">
            {formatRelativeTime(message.timestamp)}
          </Text>

          {isAssistant && (
            <TouchableOpacity
              onPress={() => onSpeak?.(message.content)}
              className="ml-2"
            >
              <Ionicons name="volume-high-outline" size={16} color="#94a3b8" />
            </TouchableOpacity>
          )}

          {message.audioUri && (
            <TouchableOpacity
              onPress={() => onPlayAudio?.(message.audioUri!)}
              className="ml-2"
            >
              <Ionicons name="play-circle-outline" size={16} color="#94a3b8" />
            </TouchableOpacity>
          )}
        </View>

        {message.feedback && message.feedback.suggestions && message.feedback.suggestions.length > 0 && (
          <View className="mt-1 bg-yellow-50 dark:bg-yellow-900/30 rounded-xl p-2">
            <Text className="text-yellow-700 dark:text-yellow-300 text-xs font-medium">Suggestions:</Text>
            {message.feedback.suggestions.map((s, i) => (
              <Text key={i} className="text-yellow-600 dark:text-yellow-400 text-xs mt-0.5">
                • {s}
              </Text>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
