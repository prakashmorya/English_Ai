import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ChatInputProps {
  onSendText: (text: string) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  isRecording: boolean;
  isProcessing: boolean;
}

export function ChatInput({
  onSendText,
  onStartRecording,
  onStopRecording,
  isRecording,
  isProcessing,
}: ChatInputProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<TextInput>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (trimmed) {
      onSendText(trimmed);
      setText("");
      Keyboard.dismiss();
    }
  };

  return (
    <View className="flex-row items-center px-4 py-2 bg-white dark:bg-dark-900 border-t border-dark-100 dark:border-dark-800">
      <View className="flex-1 flex-row items-center bg-dark-50 dark:bg-dark-800 rounded-2xl px-4 mr-2">
        <TextInput
          ref={inputRef}
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
          placeholderTextColor="#94a3b8"
          className="flex-1 py-3 text-dark-900 dark:text-white text-base max-h-20"
          multiline
          editable={!isProcessing}
          onSubmitEditing={handleSend}
        />
        {text.trim().length > 0 ? (
          <TouchableOpacity
            onPress={handleSend}
            disabled={isProcessing}
            className="bg-primary-500 rounded-full p-2 ml-2"
          >
            <Ionicons name="send" size={18} color="#fff" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={isRecording ? onStopRecording : onStartRecording}
            disabled={isProcessing}
            className={`rounded-full p-2 ml-2 ${isRecording ? "bg-red-500" : "bg-dark-200 dark:bg-dark-700"}`}
          >
            <Ionicons
              name={isRecording ? "stop" : "mic"}
              size={18}
              color={isRecording ? "#fff" : "#64748b"}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
