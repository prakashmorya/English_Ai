import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChatStore } from "../../stores/chatStore";
import { ChatBubble } from "../../components/chat/ChatBubble";
import { ChatInput } from "../../components/chat/ChatInput";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { textToSpeech } from "../../api/tts";
import { speechToText } from "../../api/stt";

export function ChatScreen({ navigation }: any) {
  const {
    activeConversation,
    sendMessage,
    isProcessing,
    createConversation,
  } = useChatStore();

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (!activeConversation) {
      createConversation("AI Conversation");
    }
  }, []);

  useEffect(() => {
    if (activeConversation?.messages.length) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [activeConversation?.messages.length]);

  const handleSendText = (text: string) => {
    sendMessage(text, "text");
  };

  const handleStartRecording = async () => {
    const hasPermission = await speechToText.requestPermission();
    if (hasPermission) {
      navigation.navigate("VoiceChat");
    }
  };

  const handleStopRecording = () => {
    // handled in VoiceChatScreen
  };

  const handleSpeak = (text: string) => {
    textToSpeech.speak(text);
  };

  const messages = activeConversation?.messages || [];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-lg font-bold text-dark-900 dark:text-white">
            {activeConversation?.title || "AI Speaking Partner"}
          </Text>
          <Text className="text-dark-500 text-xs">Practice English conversation</Text>
        </View>
        {isProcessing && (
          <View className="flex-row items-center">
            <View className="w-2 h-2 rounded-full bg-primary-500 mr-1" />
            <Text className="text-primary-500 text-xs">Thinking...</Text>
          </View>
        )}
      </View>

      {messages.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mb-4">
            <Ionicons name="chatbubbles" size={48} color="#22c55e" />
          </View>
          <Text className="text-xl font-bold text-dark-900 dark:text-white text-center mb-2">
            Start Speaking English
          </Text>
          <Text className="text-dark-500 text-center">
            I'm your AI English coach. Let's practice conversation together!
          </Text>
          <View className="mt-6 bg-dark-50 dark:bg-dark-800 rounded-xl p-4 max-w-sm">
            <Text className="text-dark-500 text-sm italic">
              Try saying: "Hello! Can you help me practice English conversation?"
            </Text>
          </View>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble message={item} onSpeak={handleSpeak} />
          )}
          contentContainerStyle={{ paddingVertical: 16 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />
      )}

      <ChatInput
        onSendText={handleSendText}
        onStartRecording={handleStartRecording}
        onStopRecording={handleStopRecording}
        isRecording={false}
        isProcessing={isProcessing}
      />
    </SafeAreaView>
  );
}
