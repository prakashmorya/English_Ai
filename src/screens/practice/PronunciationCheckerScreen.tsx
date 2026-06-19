import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSpeakingStore } from "../../stores/speakingStore";
import { speechToText } from "../../api/stt";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ScoreCircle } from "../../components/ui/ScoreCircle";
import { WordHighlight } from "../../components/practice/WordHighlight";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";

const SAMPLE_SENTENCES = [
  "The quick brown fox jumps over the lazy dog",
  "She sells seashells by the seashore",
  "How much wood would a woodchuck chuck",
  "Peter Piper picked a peck of pickled peppers",
  "I have been studying English for three years",
];

export function PronunciationCheckerScreen({ navigation }: any) {
  const { analyzePronunciation, isProcessing } = useSpeakingStore();
  const [targetSentence, setTargetSentence] = useState(SAMPLE_SENTENCES[0]);
  const [spokenText, setSpokenText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    setIsRecording(true);
    setResult(null);
    setSpokenText("");

    await speechToText.startListening(
      (text) => {
        setSpokenText(text);
      },
      (partial) => {
        // ignore partial results
      },
      (error) => {
        console.error(error);
        setIsRecording(false);
      }
    );
  };

  const stopRecording = async () => {
    setIsRecording(false);
    const finalText = await speechToText.stopListening();
    const textToUse = finalText || spokenText;

    if (textToUse.trim()) {
      setSpokenText(textToUse);
      const analysisResult = await analyzePronunciation(
        textToUse,
        targetSentence,
        "practice_1"
      );
      setResult(analysisResult);
    }
  };

  const handleSelectSentence = (sentence: string) => {
    setTargetSentence(sentence);
    setResult(null);
    setSpokenText("");
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="flex-row items-center px-4 py-3 border-b border-dark-100 dark:border-dark-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-dark-900 dark:text-white flex-1">
          Pronunciation Checker
        </Text>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        <Text className="text-dark-500 text-sm mb-3">
          Select a sentence and read it aloud:
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {SAMPLE_SENTENCES.map((s, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => handleSelectSentence(s)}
              className={`mr-2 px-4 py-2 rounded-full ${
                targetSentence === s
                  ? "bg-primary-500"
                  : "bg-dark-100 dark:bg-dark-800"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  targetSentence === s ? "text-white" : "text-dark-700 dark:text-dark-300"
                }`}
              >
                Sentence {i + 1}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Card className="mb-6">
          <Text className="text-dark-400 text-xs mb-2">Target Sentence:</Text>
          <Text className="text-dark-900 dark:text-white text-lg font-medium leading-6">
            {targetSentence}
          </Text>
        </Card>

        {isProcessing ? (
          <LoadingSpinner message="Analyzing pronunciation..." />
        ) : result ? (
          <View>
            <View className="items-center mb-6">
              <ScoreCircle score={result.score} size={120} showLevel />
            </View>

            {result.mistakes && result.mistakes.length > 0 && (
              <Card className="mb-4">
                <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
                  Word Analysis
                </Text>
                <WordHighlight
                  spokenText={result.spokenText}
                  targetText={result.targetText}
                  mistakes={result.mistakes}
                />
              </Card>
            )}

            <Card className="mb-4 bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800">
              <Text className="text-primary-700 dark:text-primary-300 font-medium mb-2">
                Feedback
              </Text>
              <Text className="text-primary-600 dark:text-primary-400">
                {result.feedback || "Great effort! Keep practicing to improve your pronunciation."}
              </Text>
            </Card>

            <View className="flex-row space-x-3 mb-6">
              <Card className="flex-1 items-center">
                <Text className="text-dark-400 text-xs">Fluency</Text>
                <Text className="text-2xl font-bold text-dark-900 dark:text-white">
                  {result.wordScores?.[0]?.score || result.score}
                </Text>
              </Card>
              <Card className="flex-1 items-center">
                <Text className="text-dark-400 text-xs">Accuracy</Text>
                <Text className="text-2xl font-bold text-dark-900 dark:text-white">
                  {result.mistakes?.length
                    ? 100 - result.mistakes.length * 10
                    : 100}
                </Text>
              </Card>
              <Card className="flex-1 items-center">
                <Text className="text-dark-400 text-xs">Mistakes</Text>
                <Text className="text-2xl font-bold text-red-500">
                  {result.mistakes?.length || 0}
                </Text>
              </Card>
            </View>

            <Button
              title="Try Again"
              onPress={() => {
                setResult(null);
                setSpokenText("");
              }}
              variant="outline"
              size="lg"
              className="mb-4"
            />
          </View>
        ) : (
          <View className="items-center py-8">
            <View className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mb-4">
              <Ionicons name="mic-outline" size={48} color="#22c55e" />
            </View>
            <Text className="text-lg font-bold text-dark-900 dark:text-white mb-2">
              Read the sentence aloud
            </Text>
            <Text className="text-dark-500 text-center mb-6">
              Tap the microphone button to start recording
            </Text>

            <TouchableOpacity
              onPress={isRecording ? stopRecording : startRecording}
              className={`w-20 h-20 rounded-full items-center justify-center ${
                isRecording ? "bg-red-500" : "bg-primary-500"
              }`}
            >
              <Ionicons
                name={isRecording ? "stop" : "mic"}
                size={36}
                color="#fff"
              />
            </TouchableOpacity>

            {isRecording && (
              <Text className="text-red-500 mt-3 font-medium">
                Recording... Tap to stop
              </Text>
            )}

            {spokenText ? (
              <Card className="mt-4 w-full">
                <Text className="text-dark-400 text-xs mb-1">You said:</Text>
                <Text className="text-dark-900 dark:text-white">{spokenText}</Text>
              </Card>
            ) : null}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
