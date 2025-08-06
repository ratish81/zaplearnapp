import { InterestChipProps } from "@/types/interest";
import { formatText } from "@/utils/format-text";
import { Pressable, Text } from "react-native";

export function InterestChip({ label, selected, onPress }: InterestChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`m-1 px-4 py-2 rounded-full border ${
        selected
          ? "bg-blue-600 border-blue-600"
          : "bg-transparent dark:bg-transparent border-gray-300 dark:border-gray-700"
      }`}
    >
      <Text
        className={`${
          selected ? "text-white" : "text-gray-800 dark:text-white"
        }`}
      >
        {formatText(label)}
      </Text>
    </Pressable>
  );
}
