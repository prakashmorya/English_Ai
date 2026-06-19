import React, { useState } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function RegisterScreen({ navigation }: any) {
  const { register, isLoading, error, clearError } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleRegister = async () => {
    setLocalError("");
    if (!name || !email || !password) {
      setLocalError("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }
    await register(email, password, name);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white dark:bg-dark-900"
    >
      <View className="flex-1 px-6 justify-center">
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-primary-500 items-center justify-center mb-4">
            <Ionicons name="chatbubbles" size={40} color="#fff" />
          </View>
          <Text className="text-3xl font-bold text-dark-900 dark:text-white">
            Create Account
          </Text>
          <Text className="text-dark-500 mt-2">Start your English learning journey</Text>
        </View>

        {(error || localError) && (
          <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4">
            <Text className="text-red-600 dark:text-red-400 text-sm text-center">
              {error || localError}
            </Text>
          </View>
        )}

        <Input
          label="Full Name"
          placeholder="Enter your name"
          value={name}
          onChangeText={(v) => { setName(v); clearError(); setLocalError(""); }}
          icon="person-outline"
        />

        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={(v) => { setEmail(v); clearError(); setLocalError(""); }}
          keyboardType="email-address"
          autoCapitalize="none"
          icon="mail-outline"
        />

        <Input
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={(v) => { setPassword(v); clearError(); setLocalError(""); }}
          isPassword
          icon="lock-closed-outline"
        />

        <Input
          label="Confirm Password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChangeText={(v) => { setConfirmPassword(v); setLocalError(""); }}
          isPassword
          icon="lock-closed-outline"
        />

        <Button
          title="Create Account"
          onPress={handleRegister}
          isLoading={isLoading}
          disabled={!name || !email || !password || !confirmPassword}
          size="lg"
          className="w-full mb-6 mt-2"
        />

        <View className="flex-row justify-center">
          <Text className="text-dark-500">Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-primary-500 font-bold">Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
