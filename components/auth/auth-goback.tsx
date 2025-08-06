import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, useColorScheme } from "react-native";

export default function AuthGoback({
  top,
  goBack,
}: {
  top?: string;
  goBack?: () => void;
}) {
  const router = useRouter();

  const theme = useColorScheme();

  return (
    <TouchableOpacity
      className={`mb-6 ${top}`}
      onPress={goBack ? goBack : () => router.back()}
    >
      <MaterialCommunityIcons
        name="arrow-left"
        size={24}
        color={theme === "dark" ? "white" : "black"}
      />
    </TouchableOpacity>
  );
}
