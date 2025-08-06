import AuthLoaderModal from "@/components/auth/auth-modal";
import SocialBtn from "@/components/auth/social-btns";
import RoundBtn from "@/components/common/buttons/round-btn";
import Title from "@/components/common/typography/title";
import { useMicrosoftSignIn } from "@/hooks/useSignIn";
import { reset } from "@/state/auth/auth.slice";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  Image,
  Platform,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import {
  configureGoogleSignIn,
  signInWithApple,
  signInWithGoogle,
} from "@/utils/social-auth-methods";
import { Toast } from "toastify-react-native";

export default function LoginScreen() {
  const router = useRouter();

  const { isMicrosoftSignInPending, signInWithMicrosoft } =
    useMicrosoftSignIn();

  const [isPending, setIsPending] = React.useState(false);

  const theme = useColorScheme();

  const dispatch = useDispatch();

  const { isLoading, error, success, user } = useSelector(
    (state: any) => state.auth
  );

  useEffect(() => {
    if (success && user && user?.user_interest?.length > 0) {
      router.replace("/(dashboard)");
    } else if (success && user && user?.user_interest?.length === 0) {
      router.replace("/interests");
    }

    if (error) {
      Toast.show({
        type: "error",
        text2: error,
        position: "bottom",
      });
    }

    dispatch(reset());
  }, [success, user, dispatch, router, error]);

  // Google Sign In
  useEffect(() => {
    configureGoogleSignIn();
  }, []);

  return (
    <View className="flex-1 p-4 py-16 items-center justify-evenly gap-4 bg-white dark:bg-black text-black dark:text-white">
      <Image
        style={{ width: 158, height: 104 }}
        source={
          theme === "dark"
            ? require("../../assets/images/bootsplash/logo-white.png")
            : require("../../assets/images/bootsplash/logo.png")
        }
      />
      <Title>Upskill. Elevate. Dominate.</Title>
      <View className="w-full gap-6">
        {Platform.OS === "ios" && (
          <SocialBtn
            name="Continue with Apple"
            icon={
              theme === "dark"
                ? require("../../assets/images/brand/apple-white.png")
                : require("../../assets/images/brand/apple-img.png")
            }
            onPress={() => signInWithApple(dispatch, setIsPending)}
          />
        )}
        <SocialBtn
          name="Continue with Google"
          icon={require("../../assets/images/brand/google-img.png")}
          onPress={() => signInWithGoogle(dispatch, setIsPending)}
        />
        <SocialBtn
          name="Continue with Office 365"
          icon={require("../../assets/images/brand/ms-img.png")}
          onPress={() => signInWithMicrosoft()}
        />
      </View>
      <View className="w-full flex flex-row items-center justify-center gap-4">
        <View className="w-[45%] border-b border-[#EEEEEE] dark:border-white/40"></View>
        <Text className="text-[#616161] text-[16px] dark:text-white font-semibold">
          or
        </Text>
        <View className="w-[45%] border-b border-[#EEEEEE] dark:border-white/40"></View>
      </View>
      <RoundBtn
        bgColor="bg-primary"
        name="Continue with Email"
        onPress={() => router.replace("/(auth)/login")}
      />
      <View className="w-full flex flex-row items-center justify-center gap-2">
        <Text className="text-secondary dark:text-white">
          Don&apos;t have an account?
        </Text>
        <TouchableOpacity onPress={() => router.replace("/(auth)/signup")}>
          <Text className="text-primary font-semibold">Sign Up</Text>
        </TouchableOpacity>
      </View>

      <AuthLoaderModal
        isVisible={isLoading || isPending || isMicrosoftSignInPending}
      />
    </View>
  );
}
