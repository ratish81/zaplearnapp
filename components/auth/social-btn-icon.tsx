import React from "react";
import { Image, TouchableOpacity } from "react-native";

export default function SocialBtnIcon({
  icon,
  onPress,
}: {
  icon: any;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-[25%] flex items-center justify-center gap-4 p-4 bg-white dark:bg-black border border-[#EEEEEE] dark:border-gray-700 rounded-lg"
    >
      <Image source={icon} className="w-6 h-6" />
    </TouchableOpacity>
  );
}
