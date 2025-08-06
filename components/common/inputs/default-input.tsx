import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

export default function Input({
  placeholder,
  isEmail,
  keyboardType,
  value,
  onChangeText,
  secureTextEntry,
  iconName,
  error,
}: {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "numeric" | "email-address";
  iconName?: any;
  error?: string | boolean;
  isEmail?: boolean;
}) {
  const theme = useColorScheme();
  const [isSecureTextEntry, setIsSecureTextEntry] = useState(secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="mb-4 w-[100%]">
      <View
        className={`flex-row items-center gap-2 rounded-lg px-4 bg-input dark:bg-dark border-2 ${
          error
            ? "border-red"
            : isFocused
            ? "border-primary"
            : "border-transparent"
        }`}
      >
        {/* @ts-ignore */}
        {iconName && (
          <Ionicons
            name={iconName}
            size={20}
            color={
              theme === "dark" && value !== ""
                ? "white"
                : theme === "light" && value !== ""
                ? "black"
                : "gray"
            }
          />
        )}
        <TextInput
          keyboardType={isEmail ? "email-address" : keyboardType}
          autoCapitalize={isEmail ? "none" : "none"}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={isSecureTextEntry}
          className="flex-1 p-4 bg-input dark:bg-dark text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-500"
          selectionColor={useColorScheme() === "dark" ? "#6366F1" : "#4F46E5"}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsSecureTextEntry(!isSecureTextEntry)}
            className="pr-2"
          >
            <Ionicons
              name={isSecureTextEntry ? "eye-off" : "eye"}
              size={20}
              color={
                theme === "dark" && value !== ""
                  ? "white"
                  : theme === "light" && value !== ""
                  ? "black"
                  : "gray"
              }
            />
          </TouchableOpacity>
        )}
      </View>
      {error && typeof error === "string" && (
        <Text className="text-red text-xs mt-1 ml-2">{error}</Text>
      )}
    </View>
  );
}
