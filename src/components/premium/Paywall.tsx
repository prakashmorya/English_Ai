import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../ui/Button";

interface PaywallProps {
  onClose: () => void;
  onSubscribe: (plan: "monthly" | "yearly") => void;
}

const FEATURES = [
  { icon: "infinite", text: "Unlimited AI conversations" },
  { icon: "analytics", text: "Advanced pronunciation analysis" },
  { icon: "school", text: "IELTS speaking practice" },
  { icon: "language", text: "TOEFL speaking practice" },
  { icon: "trending-up", text: "Detailed progress reports" },
  { icon: "volume-high", text: "Voice recognition with feedback" },
];

export function Paywall({ onClose, onSubscribe }: PaywallProps) {
  return (
    <View className="flex-1 bg-white dark:bg-dark-900">
      <TouchableOpacity
        onPress={onClose}
        className="absolute top-12 right-4 z-10 w-10 h-10 rounded-full bg-dark-100 dark:bg-dark-800 items-center justify-center"
      >
        <Ionicons name="close" size={24} color="#64748b" />
      </TouchableOpacity>

      <View className="flex-1 px-6 pt-20">
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-accent-100 dark:bg-accent-900/40 items-center justify-center mb-4">
            <Ionicons name={"trophy" as any} size={40} color="#d946ef" />
          </View>
          <Text className="text-3xl font-bold text-dark-900 dark:text-white text-center">
            Unlock Premium
          </Text>
          <Text className="text-dark-500 text-center mt-2 text-base">
            Take your English to the next level
          </Text>
        </View>

        <View className="mb-8">
          {FEATURES.map((feature, i) => (
            <View key={i} className="flex-row items-center mb-4">
              <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/40 items-center justify-center mr-3">
                <Ionicons
                  name={feature.icon as keyof typeof Ionicons.glyphMap}
                  size={22}
                  color="#22c55e"
                />
              </View>
              <Text className="text-dark-700 dark:text-dark-300 flex-1">
                {feature.text}
              </Text>
            </View>
          ))}
        </View>

        <View className="space-y-3 mb-6">
          <TouchableOpacity
            onPress={() => onSubscribe("yearly")}
            className="bg-dark-900 dark:bg-dark-800 rounded-2xl p-4 flex-row items-center justify-between"
          >
            <View>
              <Text className="text-white font-bold text-lg">Yearly</Text>
              <Text className="text-dark-400 text-sm">$49.99/year</Text>
            </View>
            <View className="items-end">
              <Text className="text-primary-500 font-bold">$4.17/mo</Text>
              <View className="bg-primary-500 rounded-full px-2 py-0.5 mt-1">
                <Text className="text-white text-xs font-bold">SAVE 60%</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onSubscribe("monthly")}
            className="bg-dark-100 dark:bg-dark-800 rounded-2xl p-4 flex-row items-center justify-between"
          >
            <View>
              <Text className="text-dark-900 dark:text-white font-bold text-lg">Monthly</Text>
              <Text className="text-dark-400 text-sm">$9.99/month</Text>
            </View>
            <Text className="text-dark-500 font-bold">$9.99/mo</Text>
          </TouchableOpacity>
        </View>

        <Text className="text-dark-400 text-xs text-center">
          Cancel anytime. Subscription auto-renews.
        </Text>
      </View>
    </View>
  );
}
