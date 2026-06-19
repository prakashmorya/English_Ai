import React, { useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useProgressStore } from "../../stores/progressStore";
import { useAuthStore } from "../../stores/authStore";
import { Card } from "../../components/ui/Card";
import { StatCard } from "../../components/dashboard/StatCard";
import { WeeklyChart } from "../../components/dashboard/WeeklyChart";
import { StreakCalendar } from "../../components/dashboard/StreakCalendar";
import { StreakIndicator } from "../../components/ui/StreakIndicator";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { ScoreCircle } from "../../components/ui/ScoreCircle";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { PremiumBadge } from "../../components/premium/PremiumBadge";
import { useSettingsStore } from "../../stores/settingsStore";

export function ProgressDashboardScreen({ navigation }: any) {
  const { user } = useAuthStore();
  const { progress, dailyActivities, achievements, weeklyReport, loadProgress, getWeeklyReport, isLoading } =
    useProgressStore();
  const { settings } = useSettingsStore();

  useEffect(() => {
    loadProgress();
  }, []);

  useEffect(() => {
    if (dailyActivities.length > 0) {
      getWeeklyReport();
    }
  }, [dailyActivities]);

  if (isLoading || !progress) {
    return <LoadingSpinner fullScreen message="Loading progress..." />;
  }

  const skillScores = [
    { name: "Pronunciation", score: progress.pronunciationScore, color: "#3b82f6", icon: "mic" },
    { name: "Grammar", score: progress.grammarScore, color: "#d946ef", icon: "text" },
    { name: "Vocabulary", score: progress.vocabularyScore, color: "#f97316", icon: "book" },
    { name: "Fluency", score: progress.fluencyScore, color: "#06b6d4", icon: "chatbubbles" },
  ];

  const xpForNextLevel = progress.level === "beginner" ? 500 : progress.level === "intermediate" ? 1000 : 2000;
  const xpProgress = Math.min((progress.xp % xpForNextLevel) / xpForNextLevel * 100, 100);

  return (
    <SafeAreaView className="flex-1 bg-dark-50 dark:bg-dark-950">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="bg-white dark:bg-dark-900 px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Avatar name={user?.name || "You"} size="lg" />
              <View className="ml-3">
                <View className="flex-row items-center">
                  <Text className="text-xl font-bold text-dark-900 dark:text-white">
                    {user?.name || "Learner"}
                  </Text>
                  <PremiumBadge isPremium={!!user?.isPremium} size="sm" className="ml-2" />
                </View>
                <Text className="text-dark-500 text-sm capitalize">
                  {progress.level} level
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
              <Ionicons name="settings-outline" size={24} color="#64748b" />
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center justify-between">
            <StreakIndicator streak={progress.dailyStreak} />
            <View className="items-end">
              <Text className="text-dark-400 text-xs">Level Progress</Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-dark-900 dark:text-white font-bold text-lg mr-2">
                  {progress.xp} XP
                </Text>
              </View>
            </View>
          </View>

          <View className="mt-3">
            <ProgressBar progress={xpProgress} color="#22c55e" height={6} />
            <Text className="text-dark-400 text-xs mt-1">
              {xpForNextLevel - (progress.xp % xpForNextLevel)} XP to next level
            </Text>
          </View>
        </View>

        <View className="px-4 pt-4">
          <View className="flex-row items-center mb-4">
            <ScoreCircle score={progress.overallScore} size={80} label="Overall" />
            <View className="flex-1 ml-4">
              {skillScores.map((skill) => (
                <View key={skill.name} className="flex-row items-center mb-2">
                  <Ionicons name={skill.icon as keyof typeof Ionicons.glyphMap} size={14} color={skill.color} />
                  <Text className="text-dark-700 dark:text-dark-300 text-xs ml-2 flex-1">
                    {skill.name}
                  </Text>
                  <View className="w-20 mr-2">
                    <ProgressBar progress={skill.score} color={skill.color} height={4} />
                  </View>
                  <Text className="text-dark-500 text-xs font-medium w-7 text-right">
                    {skill.score}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="px-4">
          <View className="flex-row space-x-3 mb-4">
            <View className="flex-1">
              <StatCard
                title="Total Sessions"
                value={progress.totalSessions}
                icon="chatbubbles"
                color="#22c55e"
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Speaking Time"
                value={`${Math.round(progress.totalSpeakingTime / 60)}m`}
                icon="time-outline"
                color="#3b82f6"
              />
            </View>
          </View>

          <View className="flex-row space-x-3 mb-4">
            <View className="flex-1">
              <StatCard
                title="Sentences"
                value={progress.totalPracticeSentences}
                icon="text"
                color="#d946ef"
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Best Streak"
                value={`${progress.longestStreak}d`}
                icon="flame"
                color="#f97316"
              />
            </View>
          </View>
        </View>

        <View className="px-4">
          <StreakCalendar
            streak={progress.dailyStreak}
            activities={dailyActivities}
          />
        </View>

        <View className="px-4">
          <WeeklyChart activities={dailyActivities} />
        </View>

        <View className="px-4 mb-4">
          <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
            Achievements
          </Text>
          <View className="flex-row flex-wrap">
            {achievements.slice(0, 6).map((achievement) => {
              const isUnlocked = !!achievement.unlockedAt;
              const progress = Math.min(
                (achievement.progress / achievement.requirement) * 100,
                100
              );
              return (
                <View key={achievement.id} className="w-1/3 p-1">
                  <Card
                    className={`items-center p-3 ${isUnlocked ? "opacity-100" : "opacity-50"}`}
                  >
                    <View
                      className={`w-10 h-10 rounded-full items-center justify-center mb-2 ${
                        isUnlocked
                          ? "bg-primary-100 dark:bg-primary-900/40"
                          : "bg-dark-100 dark:bg-dark-800"
                      }`}
                    >
                      <Ionicons
                        name={
                          isUnlocked
                            ? "trophy"
                            : "lock-closed"
                        }
                        size={20}
                        color={isUnlocked ? "#22c55e" : "#94a3b8"}
                      />
                    </View>
                    <Text className="text-dark-700 dark:text-dark-300 text-xs text-center leading-4">
                      {achievement.title}
                    </Text>
                  </Card>
                </View>
              );
            })}
          </View>
        </View>

        {weeklyReport && weeklyReport.dailyActivities.length > 0 && (
          <View className="px-4 mb-8">
            <Text className="text-lg font-bold text-dark-900 dark:text-white mb-3">
              Weekly Report
            </Text>
            <Card>
              <View className="flex-row justify-between mb-4">
                <View className="items-center">
                  <Text className="text-dark-400 text-xs">Sessions</Text>
                  <Text className="text-dark-900 dark:text-white font-bold text-xl">
                    {weeklyReport.totalSessions}
                  </Text>
                </View>
                <View className="items-center">
                  <Text className="text-dark-400 text-xs">Avg Score</Text>
                  <Text className="text-dark-900 dark:text-white font-bold text-xl">
                    {weeklyReport.averageScore}
                  </Text>
                </View>
                <View className="items-center">
                  <Text className="text-dark-400 text-xs">Change</Text>
                  <Text
                    className={`font-bold text-xl ${
                      weeklyReport.scoreChange >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {weeklyReport.scoreChange >= 0 ? "+" : ""}
                    {weeklyReport.scoreChange}
                  </Text>
                </View>
              </View>

              <View className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
                <Text className="text-primary-700 dark:text-primary-300 text-sm font-medium mb-1">
                  Tip
                </Text>
                <Text className="text-primary-600 dark:text-primary-400 text-xs">
                  Consistency is key! Try to practice at least 10 minutes every day for best results.
                </Text>
              </View>
            </Card>
          </View>
        )}

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
