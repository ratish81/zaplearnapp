import { setSelectedTab } from "@/state/navigator/navigator";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

export default function BottomNavigator({
  selectedTab,
}: {
  selectedTab: string;
}) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const dispatch = useDispatch();

  const isActiveTab = (tab: string) => selectedTab === tab;

  return (
    <View
      className={`h-16 absolute bottom-0 w-full z-10 flex-row pt-4 items-center justify-around ${
        isDark ? "bg-black" : "bg-white"
      } border-t ${isDark ? "border-black" : "border-gray-200"}`}
    >
      <TouchableOpacity
        onPress={() => dispatch(setSelectedTab("home"))}
        className="items-center"
      >
        <MaterialCommunityIcons
          name="home-variant"
          size={24}
          color={isActiveTab("home") ? "#4169E1" : "#A0A0A0"}
        />
        <Text
          className={`text-xs mt-1 ${
            isActiveTab("home")
              ? "text-[#4169E1]"
              : isDark
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => dispatch(setSelectedTab("discover"))}
        className="items-center"
      >
        <Ionicons
          name="search"
          size={24}
          color={isActiveTab("discover") ? "#4169E1" : "#A0A0A0"}
        />
        <Text
          className={`text-xs mt-1 ${
            isActiveTab("discover")
              ? "text-[#4169E1]"
              : isDark
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Discover
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        // onPress={() => setSelectedTab("learnings")}
        className="items-center justify-center w-12 h-12 bg-[#4169E1] rounded-full -mt-2"
      >
        {/* <Ionicons name="flash" size={20} color="white" />
         */}
        <Image
          source={require("@/assets/images/brand/flash.png")}
          className="w-6 h-10"
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => dispatch(setSelectedTab("learnings"))}
        className="items-center"
      >
        <Ionicons
          name="book-outline"
          size={24}
          color={isActiveTab("learnings") ? "#4169E1" : "#A0A0A0"}
        />
        <Text
          className={`text-xs mt-1 ${
            isActiveTab("learnings")
              ? "text-[#4169E1]"
              : isDark
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Learnings
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => dispatch(setSelectedTab("profile"))}
        className="items-center"
      >
        <Ionicons
          name="person-outline"
          size={24}
          color={isActiveTab("profile") ? "#4169E1" : "#A0A0A0"}
        />
        <Text
          className={`text-xs mt-1 ${
            isActiveTab("profile")
              ? "text-[#4169E1]"
              : isDark
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}
