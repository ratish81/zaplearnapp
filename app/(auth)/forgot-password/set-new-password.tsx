import RoundBtn from "@/components/common/buttons/round-btn";
import Input from "@/components/common/inputs/default-input";
import GoBack from "@/components/common/layout/go-back";
import Title from "@/components/common/typography/title";
import { reset, resetPassword } from "@/state/auth/auth.slice";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, useColorScheme, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function SetNewPasswordScreen() {
  const [new_password, setNewPassword] = useState<string>("");
  const [confirm_password, setConfirmPassword] = useState<string>("");
  const [isError, setIsError] = useState<string>("");
  const theme = useColorScheme();

  const router = useRouter();
  const dispatch = useDispatch();

  const { isLoading, error, success, email } = useSelector(
    (state: any) => state.auth
  );

  useEffect(() => {
    if (success) {
      Toast.show({
        type: "success",
        text1: "Password Reset successful",
        position: "bottom",
      });
      router.replace("/(auth)/login");
      setNewPassword("");
      setConfirmPassword("");
    }

    if (error) {
      Toast.show({
        type: "error",
        text1: error,
        position: "bottom",
      });
    }

    dispatch(reset());
  }, [success, error, dispatch, router]);

  const handleResetPassword = () => {
    if (new_password.length < 6) {
      setIsError("new_password");
      return;
    }
    if (confirm_password.length < 6) {
      setIsError("confirm_password");
      return;
    }
    // @ts-ignore
    dispatch(resetPassword({ email, new_password, confirm_password }));
    // router.replace("/(auth)/otp");
  };

  return (
    <View className="flex-1 p-5  gap-4 bg-white dark:bg-black text-black dark:text-white">
      <View className=" flex-row  items-center gap-2">
        <GoBack
          title="Create New Password"
          onPress={() => router.replace("/(auth)/login")}
        />
      </View>
      <Image
        source={require("../../../assets/images/auth/set-password.png")}
        className="w-[200px] h-[200px] my-6 self-center"
      />
      <Title>Create Your New Password</Title>

      <View className="w-full gap-4 my-6">
        <Input
          placeholder="New Password"
          value={new_password}
          iconName="lock-closed"
          secureTextEntry
          onChangeText={setNewPassword}
          error={isError === "new_password" && new_password.length < 6}
        />
        <Input
          placeholder="Confirm Password"
          value={confirm_password}
          secureTextEntry
          iconName="lock-closed"
          onChangeText={setConfirmPassword}
          error={isError === "confirm_password" && confirm_password.length < 6}
        />
      </View>
      <RoundBtn
        isDisabled={
          !new_password ||
          !confirm_password ||
          new_password !== confirm_password ||
          isLoading
        }
        isLoading={isLoading}
        name="Continue"
        onPress={handleResetPassword}
      />
    </View>
  );
}
