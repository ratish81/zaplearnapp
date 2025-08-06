import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

export default function SectionHeader({
  title,
  description,
  more,
  onPressMore,
  icon,
}: {
  title: string;
  description: string;
  more?: string;
  onPressMore?: () => void;
  icon?: any; // Changed from string to any to accept require() statements
}) {
  const isDark = useColorScheme() === "dark";
  return (
    <View className="flex-row justify-between items-center my-4">
      <View>
        <View className="flex-row items-center gap-2">
          {icon && (
            <View className="flex justify-center items-center w-[36px] h-[36px] rounded-full bg-[#D6DFFD] dark:bg-[#0A184D]">
              <Image source={icon} className="w-[24px] h-[24px]" />
            </View>
          )}
          <View>
            <Text className="text-[14px] m-0 font-semibold text-black dark:text-white mb-1">
              {title}
            </Text>
            <Text className="text-[12px] font-medium m-0 text-[#616161] dark:text-gray-400">
              {description}
            </Text>
          </View>
        </View>
      </View>
      {onPressMore && (
        <TouchableOpacity
          onPress={onPressMore}
          className="flex-row items-center gap-2"
        >
          <Text className="text-base text-black dark:text-white font-medium mr-1">
            {more}
          </Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color={isDark ? "#fff" : "#3B82F6"}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}
