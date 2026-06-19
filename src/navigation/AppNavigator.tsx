import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../stores/authStore";
import { useSettingsStore } from "../stores/settingsStore";

import { LoginScreen } from "../screens/auth/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen";
import { GuestScreen } from "../screens/auth/GuestScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { ChatScreen } from "../screens/chat/ChatScreen";
import { VoiceChatScreen } from "../screens/chat/VoiceChatScreen";
import { PronunciationCheckerScreen } from "../screens/practice/PronunciationCheckerScreen";
import { DailyPracticeScreen } from "../screens/practice/DailyPracticeScreen";
import { GrammarCoachScreen } from "../screens/practice/GrammarCoachScreen";
import { RolePlayListScreen } from "../screens/roleplay/RolePlayListScreen";
import { RolePlaySessionScreen } from "../screens/roleplay/RolePlaySessionScreen";
import { ProgressDashboardScreen } from "../screens/progress/ProgressDashboardScreen";
import { PremiumScreen } from "../screens/premium/PremiumScreen";
import { SettingsScreen } from "../screens/settings/SettingsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStack = createNativeStackNavigator();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
      <AuthStack.Screen name="Guest" component={GuestScreen} />
    </AuthStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Practice":
              iconName = focused ? "text" : "text-outline";
              break;
            case "RolePlay":
              iconName = focused ? "people" : "people-outline";
              break;
            case "Progress":
              iconName = focused ? "bar-chart" : "bar-chart-outline";
              break;
            case "Settings":
              iconName = focused ? "settings" : "settings-outline";
              break;
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#22c55e",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#f1f5f9",
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginBottom: 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen
        name="Practice"
        component={DailyPracticeScreen}
        options={{ tabBarLabel: "Practice" }}
      />
      <Tab.Screen
        name="RolePlay"
        component={RolePlayListScreen}
        options={{ tabBarLabel: "Role Play" }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressDashboardScreen}
        options={{ tabBarLabel: "Progress" }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarLabel: "Settings" }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuthStore();
  const { settings } = useSettingsStore();

  if (isLoading) {
    return null;
  }

  return (
    <NavigationContainer
      theme={{
        dark: settings.darkMode,
        colors: {
          primary: "#22c55e",
          background: settings.darkMode ? "#020617" : "#ffffff",
          card: settings.darkMode ? "#0f172a" : "#ffffff",
          text: settings.darkMode ? "#ffffff" : "#0f172a",
          border: settings.darkMode ? "#1e293b" : "#e2e8f0",
          notification: "#22c55e",
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="VoiceChat" component={VoiceChatScreen} />
            <Stack.Screen name="PronunciationChecker" component={PronunciationCheckerScreen} />
            <Stack.Screen name="DailyPractice" component={DailyPracticeScreen} />
            <Stack.Screen name="GrammarCoach" component={GrammarCoachScreen} />
            <Stack.Screen name="RolePlayList" component={RolePlayListScreen} />
            <Stack.Screen name="RolePlaySession" component={RolePlaySessionScreen} />
            <Stack.Screen name="ProgressDashboard" component={ProgressDashboardScreen} />
            <Stack.Screen name="Premium" component={PremiumScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
