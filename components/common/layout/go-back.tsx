import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, useColorScheme, View } from "react-native";

export default function GoBack({
  onPress,
  title,
}: {
  onPress?: () => void;
  title?: string;
}) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View className="p-2 flex-row gap-3 mb-4  items-center pr-4">
      <TouchableOpacity onPress={onPress || (() => router.back())}>
        <Ionicons
          name="arrow-back"
          size={24}
          color={isDark ? "white" : "black"}
        />
      </TouchableOpacity>
      {title && (
        <Text
          onPress={onPress}
          className="text-[#212121] text-[20px] font-semibold dark:text-white pr-4"
        >
          {title}
        </Text>
      )}
    </View>
  );
}
