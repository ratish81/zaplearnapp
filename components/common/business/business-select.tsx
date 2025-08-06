import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { TextInput, TouchableOpacity, useColorScheme } from "react-native";

export default function BusinessSelect({
  placeholder,
  keyboardType,
  value,
  onChangeText,
  secureTextEntry,
  iconName = "briefcase",
}: {
  placeholder: string;
  value: string;
  onChangeText: () => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "numeric" | "email-address";
  iconName?: string;
  selected?: boolean;
}) {
  const theme = useColorScheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onChangeText}
  
      className="w-full flex-row items-center gap-2 rounded-lg px-4 bg-input dark:bg-dark placeholder:text-gray-500 dark:placeholder:text-white mb-4"
    >
      {/* @ts-ignore */}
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
      <TextInput
        placeholder={placeholder}
        value={value}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        editable={false}
        className="flex-1 rounded-md p-4 bg-input dark:bg-dark placeholder:text-gray-500 cursor-pointer dark:text-white"
      />
      <Ionicons
        name="chevron-down"
        size={20}
        color={theme === "dark" && value !== "" ? "white" : "gray"}
      />
    </TouchableOpacity>
  );
}
