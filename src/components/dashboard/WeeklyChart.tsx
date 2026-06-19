import React from "react";
import { View, Text } from "react-native";
import { DailyActivity } from "../../types/progress";
import { Card } from "../ui/Card";

interface WeeklyChartProps {
  activities: DailyActivity[];
}

export function WeeklyChart({ activities }: WeeklyChartProps) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date().getDay();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDayData = (dayName: string) => {
    const date = new Date();
    const todayDayName = dayNames[date.getDay()];
    const dayIndex = days.indexOf(dayName);
    const diff = days.indexOf(todayDayName) - dayIndex;
    const targetDate = new Date(date);
    targetDate.setDate(date.getDate() - diff);

    const dateStr = targetDate.toISOString().split("T")[0];
    return activities.find((a) => a.date === dateStr);
  };

  const maxScore = Math.max(...activities.map((a) => a.score), 100);

  return (
    <Card className="mb-4">
      <Text className="text-lg font-bold text-dark-900 dark:text-white mb-4">
        Weekly Activity
      </Text>

      <View className="flex-row justify-between items-end h-32">
        {days.map((day, i) => {
          const data = getDayData(day);
          const height = data ? (data.score / maxScore) * 100 : 0;
          const isToday = i === today - 1 || (today === 0 && i === 6);

          return (
            <View key={day} className="items-center flex-1">
              <Text className="text-dark-400 text-xs mb-1">
                {data ? data.score : "-"}
              </Text>
              <View
                className={`w-full mx-1 rounded-t-lg ${
                  isToday ? "bg-primary-500" : "bg-dark-200 dark:bg-dark-700"
                }`}
                style={{ height: Math.max(height, 4) }}
              />
              <Text
                className={`text-xs mt-1 ${
                  isToday
                    ? "text-primary-500 font-bold"
                    : "text-dark-400"
                }`}
              >
                {day}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="flex-row justify-between mt-4 pt-3 border-t border-dark-100 dark:border-dark-700">
        <View className="items-center">
          <Text className="text-dark-400 text-xs">Total Sessions</Text>
          <Text className="text-dark-900 dark:text-white font-bold text-lg">
            {activities.reduce((s, a) => s + a.sessionsCount, 0)}
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-dark-400 text-xs">Speaking Time</Text>
          <Text className="text-dark-900 dark:text-white font-bold text-lg">
            {Math.round(activities.reduce((s, a) => s + a.speakingTime, 0) / 60)}m
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-dark-400 text-xs">Avg Score</Text>
          <Text className="text-dark-900 dark:text-white font-bold text-lg">
            {activities.length > 0
              ? Math.round(
                  activities.reduce((s, a) => s + a.score, 0) / activities.length
                )
              : 0}
          </Text>
        </View>
      </View>
    </Card>
  );
}
