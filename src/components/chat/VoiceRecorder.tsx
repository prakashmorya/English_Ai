import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface VoiceRecorderProps {
  isRecording: boolean;
  onStop: () => void;
  onCancel: () => void;
  transcript?: string;
  partialTranscript?: string;
}

export function VoiceRecorder({
  isRecording,
  onStop,
  onCancel,
  transcript,
  partialTranscript,
}: VoiceRecorderProps) {
  const [elapsed, setElapsed] = useState(0);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);

      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.6,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setElapsed(0);
      pulseAnim.setValue(1);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!isRecording) return null;

  return (
    <View className="items-center py-6 px-4">
      <Animated.View
        style={{ opacity: pulseAnim }}
        className="w-20 h-20 rounded-full bg-red-500 items-center justify-center mb-4"
      >
        <Ionicons name="mic" size={36} color="#fff" />
      </Animated.View>

      <Text className="text-2xl font-bold text-red-500 mb-2">
        {formatTime(elapsed)}
      </Text>

      <Text className="text-dark-500 text-center mb-4">
        Listening...
      </Text>

      {partialTranscript && (
        <Text className="text-dark-700 dark:text-dark-300 text-center italic mb-4">
          "{partialTranscript}"
        </Text>
      )}

      <View className="flex-row space-x-4">
        <TouchableOpacity
          onPress={onCancel}
          className="bg-dark-100 dark:bg-dark-800 rounded-full p-4"
        >
          <Ionicons name="close" size={24} color="#ef4444" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onStop}
          className="bg-primary-500 rounded-full p-4"
        >
          <Ionicons name="checkmark" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text className="text-dark-400 text-xs mt-4">
        Tap checkmark when done speaking
      </Text>
    </View>
  );
}
