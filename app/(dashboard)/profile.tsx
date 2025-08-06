import ProfileMain from "@/components/common/profile/profile-main";
import { reset } from "@/state/assignments/assignments.slice";
import { getUserProfile } from "@/state/profile/profile.slice";
import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function ProfileScreen() {
  const dispatch = useDispatch();

  const { profile, isLoading, successUpdateProfilePicture } = useSelector(
    (state: any) => state.profile
  );

  useEffect(() => {
    // if (!profile) {
    // @ts-ignore
    dispatch(getUserProfile());
    // }
  }, []);

  useEffect(() => {
    if (successUpdateProfilePicture) {
      Toast.show({
        type: "success",
        text2: "Profile picture updated successfully",
        position: "bottom",
      });
      dispatch(reset());
    }
  }, [dispatch, successUpdateProfilePicture]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-black">
        <ActivityIndicator />
      </View>
    );
  }

  return <ProfileMain isLoading={isLoading} user={profile} />;
}
