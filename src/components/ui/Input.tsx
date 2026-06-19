import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  className?: string;
}

export function Input({
  label,
  error,
  icon,
  isPassword,
  className = "",
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={`mb-4 ${className}`}>
      {label && (
        <Text className="text-dark-700 dark:text-dark-300 text-sm font-medium mb-1.5">
          {label}
        </Text>
      )}
      <View
        className={`flex-row items-center bg-dark-50 dark:bg-dark-800 border-2 rounded-xl px-4 ${
          isFocused
            ? "border-primary-500"
            : error
            ? "border-red-500"
            : "border-dark-200 dark:border-dark-700"
        }`}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={isFocused ? "#22c55e" : "#94a3b8"}
            style={{ marginRight: 10 }}
          />
        )}
        <TextInput
          className="flex-1 py-3 text-dark-900 dark:text-white text-base"
          placeholderTextColor="#94a3b8"
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#94a3b8"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text className="text-red-500 text-sm mt-1">{error}</Text>
      )}
    </View>
  );
}
