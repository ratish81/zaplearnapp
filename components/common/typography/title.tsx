import React from "react";
import { Text } from "react-native";

export default function Title({ children }: { children: string }) {
  return (
    <Text className="text-[22px] font-bold dark:text-white">{children}</Text>
  );
}
