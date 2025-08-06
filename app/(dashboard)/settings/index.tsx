import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
import RoundBtn from "@/components/common/buttons/round-btn";
import GoBack from "@/components/common/layout/go-back";
import { SettingsList } from "@/components/common/settings/settings-list";
import Title from "@/components/common/typography/title";
import { useSettings } from "@/hooks/useSettings";
import { logout } from "@/state/auth/auth.slice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { router } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function SettingsScreen() {
  const { settingsItems, isLoggingOut, handleLogout } = useSettings();

  const dispatch = useDispatch();

  const { isLoading } = useSelector((state: any) => state.auth);

  const handleSignOut = async () => {
    try {
      try {
        await GoogleSignin.signOut();
      } catch (googleError) {
        console.log("Google sign out error:", googleError);
      }

      dispatch(logout() as any);
      await AsyncStorage.clear();

      router.replace("/(auth)/auth-select");
    } catch (error) {
      console.error("Logout error:", error);
      router.replace("/(auth)/auth-select");
    } finally {
      handleLogout();
    }
  };

  return (
    <View className="flex-1 p-5 bg-white dark:bg-black">
      <View className="">
        <GoBack title="Settings" onPress={() => router.back()} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <SettingsList items={settingsItems} />
      </ScrollView>

      <BottomSheet
        height={200}
        padding="p-4"
        isVisible={isLoggingOut}
        onClose={handleLogout}
      >
        {isLoading ? (
          <View className="p-4">
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        ) : (
          <View className="p-4 ">
            <View className="mb-6 flex-col items-center justify-center">
              <Title>Logout</Title>
              <View className="py-4 mt-4">
                <Text className="text-base font-bold dark:text-white">
                  Are you sure you want to log out?
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-4">
              <View className="w-1/2">
                <RoundBtn
                  name="Cancel"
                  onPress={handleLogout}
                  bgColor="bg-[#FFEDF0]"
                  color="text-red"
                />
              </View>
              <View className="w-1/2">
                <RoundBtn
                  name="Yes, Logout"
                  onPress={handleSignOut}
                  bgColor="bg-primary"
                />
              </View>
            </View>
          </View>
        )}
      </BottomSheet>
    </View>
  );
}
