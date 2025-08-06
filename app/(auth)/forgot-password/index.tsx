import RoundBtn from "@/components/common/buttons/round-btn";
import { forgotPassword, reset } from "@/state/auth/auth.slice";

import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

import GoBack from "@/components/common/layout/go-back";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState<string>("");

  const router = useRouter();
  const dispatch = useDispatch();

  const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const { isLoading, error, success } = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (success) {
      Toast.show({
        type: "success",
        text1: "Sent OTP successfully",
        position: "bottom",
      });
      router.replace("/(auth)/forgot-password/otp");
      setEmail("");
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

  const handleSendOtp = () => {
    if (!emailregex.test(email)) return;
    // @ts-ignore
    dispatch(forgotPassword({ email }));
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white dark:bg-black"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          className="flex-1 p-5"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-row items-center gap-2 mb-4">
            <GoBack
              title="Forgot Password"
              onPress={() => router.replace("/(auth)/login")}
            />
          </View>

          <View className="items-center">
            <Image
              source={require("../../../assets/images/auth/forgot-password.png")}
              className="w-[200px] h-[200px] my-4"
              resizeMode="contain"
            />
          </View>

          <Text className="text-lg font-light dark:text-white mb-6 w-[90%]">
            Enter the email associated with your account and we&apos;ll send an
            email with instructions to reset your password.
          </Text>

          <View className="w-full mb-6 bg-input dark:bg-dark p-4 rounded-lg">
            <View className="flex-row items-center gap-4">
              <Image
                source={require("../../../assets/images/auth/email-password.png")}
                className="w-[60px] h-[60px]"
                resizeMode="cover"
              />
              <View className="flex-1">
                <Text className="text-sm text-gray-500 dark:text-gray-300 mb-1">
                  Via Email:
                </Text>
                <TextInput
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  secureTextEntry={false}
                  className="flex-1 bg-input font-bold dark:bg-dark text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-500"
                  selectionColor={
                    useColorScheme() === "dark" ? "#6366F1" : "#4F46E5"
                  }
                />
                {/* <Input
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={handleSendOtp}
                /> */}
              </View>
            </View>
          </View>

          <View className="mt-10">
            <RoundBtn
              bgColor="bg-primary"
              name="Send OTP"
              onPress={handleSendOtp}
              isLoading={isLoading}
              isDisabled={!email || !emailregex.test(email) || isLoading}
            />
          </View>

          {/* Add some bottom padding to ensure content isn't hidden by the keyboard */}
          <View className="h-20" />
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
