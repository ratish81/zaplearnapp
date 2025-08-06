import { Ionicons } from "@expo/vector-icons";
import { TextInput, useColorScheme, View } from "react-native";

export function SearchInput({
  placeholder,
  value,
  onChangeText,
}: {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}) {
  const theme = useColorScheme();
  return (
    <View className="">
      <View className="flex-row items-center border dark:border-white border-gray-200 rounded-[10px] px-4 py-3">
        <Ionicons
          name="search"
          size={20}
          color={theme === "dark" ? "#fff" : "##757575"}
          className="mr-2"
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || "Search..."}
          className={`flex-1 rounded-md text-[14px] text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-white  `}
          placeholderTextColor="#999"
        />
      </View>
    </View>
  );
}
