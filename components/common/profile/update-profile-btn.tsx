import React from "react";
import { Pressable, Text } from "react-native";

export default function UpdateProfileBtn({
  onPress,
  title,
  color,
}: {
  onPress: () => void;
  title: string;
  color?: string;
}) {
  return (
    <Pressable
      className="border-b w-full m-0 border-gray-200 dark:border-gray-400 rounded-[14px] p-5"
      onPress={onPress}
    >
      <Text
        className={`text-center ${
          color ? color : "text-gray-600 dark:text-gray-200"
        }`}
      >
        {title}
      </Text>
    </Pressable>
  );
}
