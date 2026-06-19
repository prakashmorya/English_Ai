import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DailyActivity } from "../../types/progress";
import { Card } from "../ui/Card";
import { getTodayDate } from "../../utils/helpers";

interface StreakCalendarProps {
  streak: number;
  activities: DailyActivity[];
}

export function StreakCalendar({ streak, activities }: StreakCalendarProps) {
  const today = new Date();
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  ).getDay();

  const getDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const isActiveDay = (day: number) => {
    const date = new Date(today.getFullYear(), today.getMonth(), day);
    const dateStr = date.toISOString().split("T")[0];
    return activities.some((a) => a.date === dateStr);
  };

  const isToday = (day: number) => {
    return day === today.getDate();
  };

  const days = getDays();

  return (
    <Card className="mb-4">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-lg font-bold text-dark-900 dark:text-white">
          {today.toLocaleString("default", { month: "long" })} {today.getFullYear()}
        </Text>
        <View className="flex-row items-center">
          <Ionicons name="flame" size={20} color="#f97316" />
          <Text className="text-dark-700 dark:text-dark-300 font-bold ml-1">
            {streak} day streak
          </Text>
        </View>
      </View>

      <View className="flex-row flex-wrap">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <View key={day} className="w-[14.28%] items-center mb-2">
            <Text className="text-dark-400 text-xs">{day[0]}</Text>
          </View>
        ))}

        {days.map((day, i) => (
          <View key={i} className="w-[14.28%] items-center mb-1 p-0.5">
            {day ? (
              <View
                className={`w-8 h-8 rounded-full items-center justify-center ${
                  isToday(day)
                    ? "bg-primary-500"
                    : isActiveDay(day)
                    ? "bg-primary-100 dark:bg-primary-900/40"
                    : "bg-dark-50 dark:bg-dark-800"
                }`}
              >
                <Text
                  className={`text-xs font-medium ${
                    isToday(day)
                      ? "text-white"
                      : isActiveDay(day)
                      ? "text-primary-600 dark:text-primary-400"
                      : "text-dark-400"
                  }`}
                >
                  {day}
                </Text>
              </View>
            ) : (
              <View className="w-8 h-8" />
            )}
          </View>
        ))}
      </View>
    </Card>
  );
}
