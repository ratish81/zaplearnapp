import React from "react";
import { Text, TouchableOpacity } from "react-native";

export default function RoundBtn({
  name,
  onPress,
  isLoading = false,
  isDisabled = false,
  bgColor = "bg-blue-600",
  padding = "p-4",
  color = "text-white",
}: {
  name: string;
  onPress: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  bgColor?: string; // Tailwind color class, e.g., "bg-red-500"
  padding?: string; // Tailwind padding class, e.g., "p-2"
  color?: string; // Tailwind text color, e.g., "text-white"
}) {
  const finalBgColor = isDisabled ? "bg-gray-500" : bgColor;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isLoading || isDisabled}
      onPress={onPress}
      className={`flex flex-row items-center justify-center gap-4 border w-full border-gray-300 dark:border-gray-700 rounded-full ${padding} ${finalBgColor}`}
    >
      <Text className={`font-bold text-[14px] ${color}`}>{name}</Text>
    </TouchableOpacity>
  );
}
