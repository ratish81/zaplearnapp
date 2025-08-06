import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";

export default function SocialBtn({
  name,
  icon,
  onPress,
}: {
  name: string;
  icon: any;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex flex-row items-center justify-center gap-4 p-4 bg-white dark:bg-black  w-full border-[##F2F2F7] dark:border-white rounded-[10px] border-[1.5px]   "
    >
      <Image source={icon} className="w-6 h-6" />
      <Text className="text-[#212121] dark:text-white font-semibold text-[12px]">
        {name}
      </Text>
    </TouchableOpacity>
  );
}
