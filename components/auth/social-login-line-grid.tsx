import SocialBtnIcon from "@/components/auth/social-btn-icon";
import React from "react";
import { Platform, useColorScheme, View } from "react-native";

import { useMicrosoftSignIn } from "@/hooks/useSignIn";
import { signInWithApple, signInWithGoogle } from "@/utils/social-auth-methods";

export default function SocialLoginLineGrid({
  dispatch,
  setIsPending,
}: {
  dispatch: any;
  setIsPending: (v: boolean) => void;
}) {
  const theme = useColorScheme();

  const { signInWithMicrosoft } = useMicrosoftSignIn();

  return (
    <View className="w-full flex flex-row items-center justify-center gap-4">
      <SocialBtnIcon
        icon={require("../../assets/images/brand/google-img.png")}
        onPress={() => signInWithGoogle(dispatch, setIsPending)}
      />
      {Platform.OS === "ios" && (
        <SocialBtnIcon
          icon={
            theme === "dark"
              ? require("../../assets/images/brand/apple-white.png")
              : require("../../assets/images/brand/apple-img.png")
          }
          onPress={() => signInWithApple(dispatch, setIsPending)}
        />
      )}
      <SocialBtnIcon
        icon={require("../../assets/images/brand/ms-img.png")}
        onPress={() => signInWithMicrosoft()}
      />
    </View>
  );
}
