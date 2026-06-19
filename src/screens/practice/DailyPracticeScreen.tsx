import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSpeakingStore } from "../../stores/speakingStore";
import { PracticeLevel } from "../../types/speaking";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { SentenceCard } from "../../components/practice/SentenceCard";
import { ScoreCircle } from "../../components/ui/ScoreCircle";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { speechToText } from "../../api/stt";
import { PRACTICE_LEVELS } from "../../utils/constants";

export function DailyPracticeScreen({ navigation }: any) {
  const {
    dailyChallenges,
    currentChallenge,
    loadDailyChallenge,
    analyzePronunciation,
    completeChallenge,
    isProcessing,
  } = useSpeakingStore();

  const [selectedLevel, setSelectedLevel] = useState<PracticeLevel>("beginner");
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [results, setResults] = useState<Record<string, any>>({});

  useEffect(() => {
    loadDailyChallenge(selectedLevel);
  }, [selectedLevel]);

  const handleLevelChange = (level: PracticeLevel) => {
    setSelectedLevel(level);
    setActiveSentenceIndex(null);
    setResults({});
  };

  const handlePracticeSentence = async (index: number) => {
    setActiveSentenceIndex(index);
    const sentence = currentChallenge?.sentences[index];
    if (!sentence) return;

    setIsRecording(true);
    setSpokenText("");

    await speechToText.startListening(
      (text) => {
        setSpokenText(text);
      },
      () => {},
      () => setIsRecording(false)
    );
  };

  const stopRecording = async () => {
    setIsRecording(false);
    const finalText = await speechToText.stopListening();
    const textToUse = finalText || spokenText;

    if (textToUse.trim() && activeSentenceIndex !== null && currentChallenge) {
      const sentence = currentChallenge.sentences[activeSentenceIndex];
      const result = await analyzePronunciation(
        textToUse,
        sentence.text,
        sentence.id
      );
      setResults((prev) => ({ ...prev, [sentence.id]: result }));

      const allCompleted = currentChallenge.sentences.every(
        (s) => results[s.id] || s.id === sentence.id
      );
      if (allCompleted) {
        const avgScore = Math.round(
          currentChallenge.sentences.reduce((sum, s) => {
            const r = results[s.id] || result;
            return sum + (r?.score || 0);
          }, 0) / currentChallenge.sentences.length
        );
        await completeChallenge(currentChallenge.id, avgScore);
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-dark-900 dark:text-white flex-1">
          Daily Practice
        </Text>
        {currentChallenge?.completed && (
          <View className="bg-green-100 dark:bg-green-900/30 rounded-full px-3 py-1">
            <Text className="text-green-600 dark:text-green-400 text-xs font-bold">
              Completed
            </Text>
          </View>
        )}
      </View>

      <View className="flex-row px-4 py-3 space-x-2">
        {PRACTICE_LEVELS.map((level) => (
          <TouchableOpacity
            key={level.id}
            onPress={() => handleLevelChange(level.id as PracticeLevel)}
            className={`flex-1 py-3 rounded-xl items-center ${
              selectedLevel === level.id
                ? "bg-primary-500"
                : "bg-dark-100 dark:bg-dark-800"
            }`}
          >
            <Text
              className={`text-sm font-bold ${
                selectedLevel === level.id ? "text-white" : "text-dark-700 dark:text-dark-300"
              }`}
            >
              {level.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView className="flex-1 px-4">
        <Card className="mb-4">
          <Text className="text-lg font-bold text-dark-900 dark:text-white mb-1">
            {currentChallenge?.title || "Daily Challenge"}
          </Text>
          <Text className="text-dark-500 text-sm">
            {currentChallenge?.description || `Practice ${selectedLevel} level sentences`}
          </Text>
          <View className="flex-row items-center mt-3">
            <Ionicons name="star" size={16} color="#eab308" />
            <Text className="text-dark-500 text-sm ml-1">
              {currentChallenge?.xpReward || 50} XP reward
            </Text>
          </View>
        </Card>

        {isProcessing && !isRecording ? (
          <LoadingSpinner message="Processing..." />
        ) : (
          currentChallenge?.sentences.map((sentence, index) => (
            <View key={sentence.id}>
              <SentenceCard
                sentence={sentence.text}
                index={index}
                isActive={activeSentenceIndex === index || isRecording}
                isCompleted={!!results[sentence.id]}
                score={results[sentence.id]?.score}
                onPress={() => handlePracticeSentence(index)}
              />

              {results[sentence.id] && (
                <View className="mb-3 ml-11">
                  <View className="bg-green-50 dark:bg-green-900/20 rounded-xl p-3">
                    <Text className="text-green-700 dark:text-green-300 text-sm">
                      Score: {results[sentence.id].score}/100
                    </Text>
                    {results[sentence.id].feedback && (
                      <Text className="text-green-600 dark:text-green-400 text-xs mt-1">
                        {results[sentence.id].feedback}
                      </Text>
                    )}
                  </View>
                </View>
              )}
            </View>
          ))
        )}

        {isRecording && (
          <View className="items-center py-6">
            <TouchableOpacity
              onPress={stopRecording}
              className="w-16 h-16 rounded-full bg-red-500 items-center justify-center mb-2"
            >
              <Ionicons name="stop" size={32} color="#fff" />
            </TouchableOpacity>
            <Text className="text-red-500 font-medium">Tap to stop recording</Text>
            {spokenText && (
              <Card className="mt-3 w-full">
                <Text className="text-dark-400 text-xs">You said:</Text>
                <Text className="text-dark-900 dark:text-white">{spokenText}</Text>
              </Card>
            )}
          </View>
        )}

        {currentChallenge?.completed && (
          <View className="items-center py-6">
            <ScoreCircle score={currentChallenge.score || 0} size={100} showLevel />
            <Text className="text-lg font-bold text-dark-900 dark:text-white mt-3">
              Challenge Complete!
            </Text>
            <Text className="text-dark-500">Great work today!</Text>
          </View>
        )}

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
