import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChatStore } from "../../stores/chatStore";
import { speechToText } from "../../api/stt";
import { textToSpeech } from "../../api/tts";
import { VoiceRecorder } from "../../components/chat/VoiceRecorder";

export function VoiceChatScreen({ navigation }: any) {
  const { sendAudioMessage, isProcessing } = useChatStore();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [partialTranscript, setPartialTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);

  const startRecording = async () => {
    setTranscript("");
    setPartialTranscript("");
    setAiResponse("");
    setIsRecording(true);

    await speechToText.startListening(
      (text) => {
        setTranscript(text);
      },
      (partial) => {
        setPartialTranscript(partial);
      },
      (error) => {
        console.error("STT Error:", error);
        setIsRecording(false);
      }
    );
  };

  const stopRecording = async () => {
    setIsRecording(false);
    const finalTranscript = await speechToText.stopListening();

    const textToUse = finalTranscript || transcript;
    if (!textToUse.trim()) {
      return;
    }

    setTranscript(textToUse);
    await sendAudioMessage("", textToUse);

    setTranscript("");
    setPartialTranscript("");
  };

  const cancelRecording = () => {
    speechToText.stopListening();
    setIsRecording(false);
    setTranscript("");
    setPartialTranscript("");
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-dark-900 dark:text-white flex-1">
          Voice Chat
        </Text>
        {isAiSpeaking && (
          <View className="flex-row items-center">
            <View className="w-2 h-2 rounded-full bg-primary-500 mr-1" />
            <Text className="text-primary-500 text-xs">Speaking...</Text>
          </View>
        )}
      </View>

      <View className="flex-1 items-center justify-center px-8">
        {isProcessing ? (
          <View className="items-center">
            <View className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mb-4">
              <Ionicons name="sync" size={48} color="#22c55e" />
            </View>
            <Text className="text-lg font-bold text-dark-900 dark:text-white mb-2">
              Processing...
            </Text>
            <Text className="text-dark-500 text-center">
              Analyzing your speech and generating response
            </Text>
          </View>
        ) : transcript ? (
          <View className="w-full items-center">
            <View className="bg-dark-50 dark:bg-dark-800 rounded-2xl p-4 w-full mb-4">
              <Text className="text-dark-400 text-xs mb-1">You said:</Text>
              <Text className="text-dark-900 dark:text-white text-lg">
                "{transcript}"
              </Text>
            </View>
            <TouchableOpacity
              onPress={startRecording}
              className="bg-primary-500 rounded-full p-4 mt-2"
            >
              <Ionicons name="mic" size={24} color="#fff" />
            </TouchableOpacity>
            <Text className="text-dark-500 mt-2">Tap to practice again</Text>
          </View>
        ) : (
          <>
            <Text className="text-2xl font-bold text-dark-900 dark:text-white mb-2">
              Voice Conversation
            </Text>
            <Text className="text-dark-500 text-center mb-8">
              Speak naturally and I'll respond like a real teacher
            </Text>

            <VoiceRecorder
              isRecording={isRecording}
              onStop={stopRecording}
              onCancel={cancelRecording}
              transcript={transcript}
              partialTranscript={partialTranscript}
            />

            {!isRecording && !transcript && (
              <TouchableOpacity
                onPress={startRecording}
                className="w-24 h-24 rounded-full bg-primary-500 items-center justify-center mb-4"
              >
                <Ionicons name="mic" size={48} color="#fff" />
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
