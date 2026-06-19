import React, { useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../stores/authStore";
import { useProgressStore } from "../stores/progressStore";
import { useSettingsStore } from "../stores/settingsStore";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { StreakIndicator } from "../components/ui/StreakIndicator";
import { PremiumBadge } from "../components/premium/PremiumBadge";
import { ProgressBar } from "../components/ui/ProgressBar";

interface QuickActionProps {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  onPress: () => void;
}

function QuickAction({ title, description, icon, color, onPress }: QuickActionProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="w-[48%] mb-3">
      <Card>
        <View
          className="w-12 h-12 rounded-2xl items-center justify-center mb-3"
          style={{ backgroundColor: color + "20" }}
        >
          <Ionicons name={icon} size={26} color={color} />
        </View>
        <Text className="text-dark-900 dark:text-white font-bold text-base">{title}</Text>
        <Text className="text-dark-500 text-xs mt-1 leading-4">{description}</Text>
      </Card>
    </TouchableOpacity>
  );
}

export function HomeScreen({ navigation }: any) {
  const { user } = useAuthStore();
  const { progress, loadProgress } = useProgressStore();

  useEffect(() => {
    loadProgress();
  }, []);

  const quickActions = [
    {
      title: "Free Talk",
      description: "Chat naturally with AI",
      icon: "chatbubbles" as const,
      color: "#22c55e",
      onPress: () => navigation.navigate("Chat"),
    },
    {
      title: "Voice Chat",
      description: "Speak & get feedback",
      icon: "mic" as const,
      color: "#3b82f6",
      onPress: () => navigation.navigate("VoiceChat"),
    },
    {
      title: "Pronunciation",
      description: "Check your accent",
      icon: "text" as const,
      color: "#d946ef",
      onPress: () => navigation.navigate("PronunciationChecker"),
    },
    {
      title: "Daily Practice",
      description: "Level-by-level drills",
      icon: "calendar" as const,
      color: "#f97316",
      onPress: () => navigation.navigate("DailyPractice"),
    },
    {
      title: "Grammar Coach",
      description: "Fix grammar mistakes",
      icon: "checkmark-circle" as const,
      color: "#06b6d4",
      onPress: () => navigation.navigate("GrammarCoach"),
    },
    {
      title: "Role Play",
      description: "Real-life scenarios",
      icon: "people" as const,
      color: "#8b5cf6",
      onPress: () => navigation.navigate("RolePlayList"),
    },
  ];

  const xpForNextLevel = progress?.level === "beginner" ? 500 : progress?.level === "intermediate" ? 1000 : 2000;
  const xpProgress = progress ? Math.min((progress.xp % xpForNextLevel) / xpForNextLevel * 100, 100) : 0;

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-4 pb-2">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center">
              <Avatar name={user?.name || "You"} size="md" />
              <View className="ml-3">
                <Text className="text-dark-500 text-xs">Welcome back!</Text>
                <View className="flex-row items-center">
                  <Text className="text-xl font-bold text-dark-900 dark:text-white">
                    {user?.name || "Learner"}
                  </Text>
                  <PremiumBadge isPremium={!!user?.isPremium} size="sm" className="ml-2" />
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("Progress")}>
              <View className="bg-primary-100 dark:bg-primary-900/40 rounded-full px-3 py-1.5 flex-row items-center">
                <Ionicons name="trophy" size={16} color="#22c55e" />
                <Text className="text-primary-600 dark:text-primary-400 font-bold text-sm ml-1">
                  {progress?.xp || 0}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {progress && (
            <View className="mt-2">
              <View className="flex-row items-center justify-between mb-1">
                <StreakIndicator streak={progress.dailyStreak} />
                <Badge
                  label={progress.level}
                  variant={progress.level === "beginner" ? "success" : progress.level === "intermediate" ? "info" : "premium"}
                  size="md"
                />
              </View>
              <ProgressBar progress={xpProgress} height={4} />
            </View>
          )}
        </View>

        <View className="px-4 py-2">
          <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
            Quick Practice
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {quickActions.map((action, i) => (
              <QuickAction key={i} {...action} />
            ))}
          </View>
        </View>

        <View className="px-4 pb-4">
          <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
            Today's Progress
          </Text>
          <Card className="mb-3">
            <View className="flex-row justify-between items-center">
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-dark-900 dark:text-white">
                  {progress?.totalSessions || 0}
                </Text>
                <Text className="text-dark-500 text-xs">Sessions</Text>
              </View>
              <View className="w-px h-10 bg-dark-100 dark:bg-dark-700" />
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-dark-900 dark:text-white">
                  {progress?.totalPracticeSentences || 0}
                </Text>
                <Text className="text-dark-500 text-xs">Sentences</Text>
              </View>
              <View className="w-px h-10 bg-dark-100 dark:bg-dark-700" />
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-dark-900 dark:text-white">
                  {Math.round((progress?.totalSpeakingTime || 0) / 60)}m
                </Text>
                <Text className="text-dark-500 text-xs">Speaking</Text>
              </View>
            </View>
          </Card>

          <Text className="text-dark-500 text-xs text-center mt-2">
            Practice every day to improve your English!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
