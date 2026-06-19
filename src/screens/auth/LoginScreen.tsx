import React, { useState } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function LoginScreen({ navigation }: any) {
  const { login, loginWithGoogle, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return;
    await login(email, password);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white dark:bg-dark-900"
    >
      <View className="flex-1 px-6 justify-center">
        <View className="items-center mb-10">
          <View className="w-20 h-20 rounded-full bg-primary-500 items-center justify-center mb-4">
            <Ionicons name="chatbubbles" size={40} color="#fff" />
          </View>
          <Text className="text-3xl font-bold text-dark-900 dark:text-white">
            Welcome Back
          </Text>
          <Text className="text-dark-500 mt-2">Continue your English journey</Text>
        </View>

        {error && (
          <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4">
            <Text className="text-red-600 dark:text-red-400 text-sm text-center">
              {error}
            </Text>
          </View>
        )}

        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={(v) => { setEmail(v); clearError(); }}
          keyboardType="email-address"
          autoCapitalize="none"
          icon="mail-outline"
        />

        <Input
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={(v) => { setPassword(v); clearError(); }}
          isPassword
          icon="lock-closed-outline"
        />

        <TouchableOpacity className="self-end mb-6">
          <Text className="text-primary-500 text-sm font-medium">Forgot password?</Text>
        </TouchableOpacity>

        <Button
          title="Login"
          onPress={handleLogin}
          isLoading={isLoading}
          disabled={!email || !password}
          size="lg"
          className="w-full mb-4"
        />

        <Button
          title="Continue with Google"
          onPress={loginWithGoogle}
          variant="outline"
          size="lg"
          className="w-full mb-6"
          icon={<Ionicons name="logo-google" size={20} color="#22c55e" />}
        />

        <View className="flex-row justify-center">
          <Text className="text-dark-500">Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text className="text-primary-500 font-bold">Sign Up</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("Guest")}
          className="mt-4 items-center"
        >
          <Text className="text-dark-400">Continue as Guest</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
