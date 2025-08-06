import { ProfileSection } from "@/components/common/profile/profile-section";
import { StatsGrid } from "@/components/common/profile/stat-grid";
import {
  removeProfilePicture,
  reset,
  updateProfilePicture,
} from "@/state/profile/profile.slice";
import { StatItem } from "@/types/profile";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";
import BottomSheet from "../bottom-sheet/bottom-sheet";
import UpdateProfileBtn from "./update-profile-btn";

const ProfileMain: React.FC<{ user: any; isLoading: boolean }> = ({
  user,
  isLoading,
}) => {
  const theme = useColorScheme();
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const { isLoadingUpdateProfilePicture, successUpdateProfilePicture } =
    useSelector((state: any) => state.profile);

  const dispatch = useDispatch();

  useEffect(() => {
    if (successUpdateProfilePicture) {
      Toast.success("Profile picture updated successfully");
      dispatch(reset());
      setIsBottomSheetVisible(false);
    }
  }, [dispatch, successUpdateProfilePicture]);

  const profile = {
    id: user?.user_id,
    name: user?.name,
    bio: user?.bio,
    profileImage: user?.profile_picture_url,
  };

  const stats: StatItem[] = [
    {
      id: "1",
      title: "Courses",
      value: user?.total_courses_enrolled,
      icon: "book",
      backgroundColor: "#7C3AED",
      onPress: () => router.push("/(dashboard)/courses/my-courses"),
    },
    {
      id: "2",
      title: "Score",
      value: user?.average_quiz_score,
      icon: "bar-chart",
      backgroundColor: "#10B981",
      onPress: () => {},
    },
    {
      id: "3",
      title: "Certificates",
      value: user?.certificates_count,
      icon: "ribbon",
      backgroundColor: "#3B82F6",
      onPress: () => router.push("/(dashboard)/certificates"),
    },
    {
      id: "4",
      title: "Points",
      value: user?.total_points_earned || 0,
      icon: "star",
      backgroundColor: "#EC4899",
      onPress: () => {},
    },
  ];

  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      // check if canceled
      if (result.canceled) {
        setIsBottomSheetVisible(false);
        return;
      }

      const uri = result.assets[0].uri;
      const filename = uri.split("/").pop();
      const match = /\.(\w+)$/.exec(filename ?? "");
      const type = match ? `image/${match[1]}` : `image`;

      const formData = new FormData();
      formData.append("profile_picture", {
        uri,
        name: filename,
        type,
      } as any);

      dispatch(
        // @ts-ignore
        updateProfilePicture(formData)
      );

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsBottomSheetVisible(false);
    }
  };

  return (
    <View className="flex-1 p-5 bg-white dark:bg-black">
      <ScrollView>
        <View className="flex-row justify-end items-center mb-4">
          <TouchableOpacity
            onPress={() => router.push("/(dashboard)/settings")}
            className="p-1"
          >
            <Ionicons
              name="settings-outline"
              size={24}
              color={theme === "dark" ? "white" : "#000"}
            />
          </TouchableOpacity>
        </View>
        <ProfileSection
          onChangeProfilePicture={() => setIsBottomSheetVisible(true)}
          user={{
            ...profile,
            profileImage: image || profile?.profileImage,
          }}
          onEditPress={() =>
            router.push("/(dashboard)/settings/profile/update-profile")
          }
        />
        <StatsGrid stats={stats} />
      </ScrollView>

      <BottomSheet
        isVisible={isBottomSheetVisible}
        onClose={() => setIsBottomSheetVisible(false)}
        padding="px-0"
        height={120}
      >
        {isLoadingUpdateProfilePicture ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator />
          </View>
        ) : (
          <>
            <UpdateProfileBtn
              onPress={() => {
                pickImage();
                // setIsBottomSheetVisible(false);
              }}
              title="Change Photo"
            />
            <UpdateProfileBtn
              onPress={() => {
                // @ts-ignore
                dispatch(removeProfilePicture());
                // setIsBottomSheetVisible(false);
              }}
              title="Delete Photo"
              color="text-red"
            />
            <UpdateProfileBtn
              onPress={() => setIsBottomSheetVisible(false)}
              title="Cancel"
            />
          </>
        )}
      </BottomSheet>
    </View>
  );
};

export default ProfileMain;
