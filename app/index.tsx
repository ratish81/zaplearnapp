import { isUserLoggedIn } from "@/state/auth/auth.slice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { colorScheme } from "nativewind";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, useColorScheme, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function SplashScreen() {
  const router = useRouter();

  const theme = useColorScheme();

  // check if course_id is present in the URL
  const { course_id } = useLocalSearchParams();

  const dispatch = useDispatch();
  const { user, isLoading } = useSelector((state: any) => state.auth);

  useEffect(() => {
    // @ts-ignore
    dispatch(isUserLoggedIn());
  }, []);

  useEffect(() => {
    const loadTheme = async () => {
      const value = await AsyncStorage.getItem("darkMode");
      colorScheme.set(value === "true" ? "dark" : "light");
    };

    loadTheme();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      // Navigate immediately when auth state is known
      if (user) {
        if (course_id) {
          router.push(`/courses/details/${course_id}`);
        } else {
          router.replace("/(dashboard)");
        }
      } else if (!user && !isLoading) {
        router.replace("/(auth)/auth-select");
      } else {
        router.replace("/(auth)/auth-select");
      }
    }, 200);
  }, [user, isLoading, router]);

  return (
    <View
      className={`flex-1 items-center justify-center gap-4 ${
        theme === "dark" ? "bg-black" : "bg-white"
      }`}
    >
      {/* <Image
        source={
          theme === "dark"
            ? require("../assets/images/bootsplash/shape.png")
            : require("../assets/images/bootsplash/shape-white.png")
        }
        className="flex-1 w-full"
      /> */}

      <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <Image
          source={
            theme === "dark"
              ? require("../assets/images/bootsplash/logo-white.png")
              : require("../assets/images/bootsplash/logo.png")
          }
          className=" object-contain w-48 h-48  mb-12"
        />

        <ActivityIndicator size={"large"} />
      </View>
    </View>
  );
}
