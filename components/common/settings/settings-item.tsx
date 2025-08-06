import { SettingsListItemProps } from "@/types/settings";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colorScheme } from "nativewind";
import React, { useEffect } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";

export const SettingsListItem: React.FC<SettingsListItemProps> = ({
  item,
  theme,
}) => {
  const renderRightElement = () => {
    switch (item.type) {
      case "toggle":
        return (
          <Switch
            value={item.value || false}
            onValueChange={item.onToggle}
            trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
            thumbColor={item.value ? "#FFFFFF" : "#FFFFFF"}
            ios_backgroundColor="#E5E7EB"
          />
        );
      case "navigation":
        return <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />;
      case "action":
        return null;
      default:
        return null;
    }
  };

  const isDisabled = item.type === "action" && !item.onPress;

  useEffect(() => {
    if (item.onToggle) {
      AsyncStorage.getItem("darkMode").then((value) => {
        if (value === "true") {
          colorScheme.set("dark");
        } else {
          colorScheme.set("light");
        }
      });
    }
  }, [item.onToggle]);

  // Fixed icon color logic
  const getIconColor = () => {
    // Check if this is a red/destructive item (like logout)
    if (
      item.color?.toLowerCase() === "red" ||
      item.title.toLowerCase() === "logout"
    ) {
      return "red";
    }

    // Otherwise use theme-based colors
    return theme === "dark" ? "#FFFFFF" : "#000000";
  };

  return (
    <TouchableOpacity
      className={`flex-row items-center justify-between px-5 py-4 ${
        isDisabled ? "opacity-50" : ""
      }`}
      onPress={item.onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center flex-1">
        <View className="w-6 h-6 mr-4 justify-center items-center">
          <Ionicons name={item.icon as any} size={20} color={getIconColor()} />
        </View>
        <Text
          className={`text-base font-medium ${
            item.color?.toLowerCase() === "red" ||
            item.title.toLowerCase() === "logout"
              ? "text-red"
              : "text-black dark:text-white"
          }`}
        >
          {item.title}
        </Text>
      </View>
      {renderRightElement()}
    </TouchableOpacity>
  );
};
