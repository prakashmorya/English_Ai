import React from "react";
import { View, SafeAreaView } from "react-native";
import { Paywall } from "../../components/premium/Paywall";

export function PremiumScreen({ navigation }: any) {
  const handleSubscribe = async (plan: "monthly" | "yearly") => {
    // In production, integrate with in-app purchase
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-900">
      <Paywall
        onClose={() => navigation.goBack()}
        onSubscribe={handleSubscribe}
      />
    </SafeAreaView>
  );
}
