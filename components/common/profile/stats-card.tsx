import { StatCardProps } from "@/types/profile";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, View } from "react-native";

export const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  return (
    <Pressable
      onPress={stat.onPress}
      className="bg-white dark:bg-[#1A1F39] shadow-black shadow-opacity-5 border border-gray-200 dark:border-gray-700  flex-row gap-[8px] items-center rounded-[14px] px-4 py-5 flex-1 m-1.5"
    >
      <View
        className="w-8 h-8 rounded-full justify-center items-center"
        style={{ backgroundColor: stat.backgroundColor }}
      >
        <Ionicons name={stat.icon as any} size={20} color="white" />
      </View>
      <View className="flex-1">
        <Text className="text-sm text-gray-600 mb-1 dark:text-white whitespace-nowrap">
          {stat.title}
        </Text>
        <Text className="text-lg whitespace-nowrap font-bold text-black dark:text-white">
          {stat.value}
        </Text>
      </View>
    </Pressable>
  );
};
