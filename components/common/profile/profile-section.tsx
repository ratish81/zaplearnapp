import { ProfileSectionProps } from "@/types/profile";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  user,
  onEditPress,
  onChangeProfilePicture,
}) => {
  const theme = useColorScheme();
  return (
    <View className="items-center px-5 mb-8">
      <View className="relative mb-4">
        <Image
          source={{
            uri:
              user.profileImage ||
              "https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small/Basic_Ui__28186_29.jpg",
          }}
          className="w-[100px] h-[100px] rounded-full"
        />
        <TouchableOpacity
          onPress={onChangeProfilePicture}
          className="absolute bottom-0 right-0 bg-blue-500 w-8 h-8 rounded-lg justify-center items-center border-3 border-white"
        >
          <Ionicons name="pencil" size={16} color="white" />
        </TouchableOpacity>
      </View>

      <Text className="text-2xl font-bold text-black dark:text-white mb-2">
        {user.name}
      </Text>
      <Text className="text-xs text-gray-600 dark:text-gray-200 text-center leading-6 mb-6 px-5">
        {user.bio}
      </Text>

      <TouchableOpacity
        className="flex-row items-center bg-white border-2 border-blue-500 dark:border-blue-600 dark:bg-blue-600 rounded-full py-3 px-6 gap-2 w-full justify-center"
        onPress={onEditPress}
      >
        <Ionicons
          name="pencil"
          size={16}
          color={theme === "dark" ? "white" : "#3B82F6"}
        />
        <Text className="text-blue-500 dark:text-white text-base font-semibold">
          Edit Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};
