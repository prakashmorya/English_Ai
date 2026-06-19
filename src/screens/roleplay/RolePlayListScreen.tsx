import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRolePlayStore } from "../../stores/roleplayStore";
import { RolePlayScenarioDetail } from "../../types/roleplay";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { PremiumBadge } from "../../components/premium/PremiumBadge";

const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  briefcase: "briefcase",
  bed: "bed",
  restaurant: "restaurant",
  airplane: "airplane",
  chatbubbles: "chatbubbles",
};

export function RolePlayListScreen({ navigation }: any) {
  const { scenarios, sessions } = useRolePlayStore();

  const getCompletedCount = (scenarioId: string) => {
    return sessions.filter(
      (s) => s.scenarioId === scenarioId && s.isComplete
    ).length;
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <View className="px-4 py-4 border-b border-dark-100 dark:border-dark-800">
        <Text className="text-2xl font-bold text-dark-900 dark:text-white">
          Role Play
        </Text>
        <Text className="text-dark-500 mt-1">
          Practice real-life conversations
        </Text>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {scenarios.map((scenario: RolePlayScenarioDetail) => {
          const completedCount = getCompletedCount(scenario.id);
          const iconName = ICON_MAP[scenario.icon] || "chatbubbles";

          return (
            <TouchableOpacity
              key={scenario.id}
              onPress={() => {
                if (scenario.isPremium) {
                  navigation.navigate("Premium");
                } else {
                  navigation.navigate("RolePlaySession", {
                    scenario: scenario.id,
                  });
                }
              }}
              activeOpacity={0.7}
            >
              <Card className="mb-3">
                <View className="flex-row items-center">
                  <View
                    className={`w-14 h-14 rounded-2xl items-center justify-center mr-4 ${
                      scenario.isPremium
                        ? "bg-accent-100 dark:bg-accent-900/40"
                        : "bg-primary-100 dark:bg-primary-900/40"
                    }`}
                  >
                    <Ionicons
                      name={iconName}
                      size={28}
                      color={scenario.isPremium ? "#d946ef" : "#22c55e"}
                    />
                  </View>

                  <View className="flex-1">
                    <View className="flex-row items-center">
                      <Text className="text-lg font-bold text-dark-900 dark:text-white">
                        {scenario.title}
                      </Text>
                      {scenario.isPremium && <PremiumBadge isPremium size="sm" className="ml-2" />}
                    </View>

                    <Text className="text-dark-500 text-sm mt-0.5">
                      {scenario.description}
                    </Text>

                    <View className="flex-row items-center mt-2 space-x-2">
                      <Badge
                        label={scenario.level}
                        variant={scenario.level === "beginner" ? "success" : scenario.level === "intermediate" ? "info" : "premium"}
                        size="sm"
                      />
                      <Text className="text-dark-400 text-xs">
                        {scenario.steps} steps
                      </Text>
                      <Text className="text-dark-400 text-xs">
                        {scenario.duration}
                      </Text>
                    </View>
                  </View>

                  <View className="items-center ml-2">
                    <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                    {completedCount > 0 && (
                      <Text className="text-primary-500 text-xs font-medium mt-1">
                        {completedCount}x
                      </Text>
                    )}
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          );
        })}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
