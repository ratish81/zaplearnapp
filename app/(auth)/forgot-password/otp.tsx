"use client";

import { SafeAreaView } from "react-native";

import OTPInput from "@/components/common/otp/otp-input";
import {
  forgotPassword,
  reset,
  verifyForgotPasswordOtp,
} from "@/state/auth/auth.slice";
import { router } from "expo-router";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function OTPScreenForgotPassword() {
  const dispatch = useDispatch();

  const { email, success, isLoading, error, actionType } = useSelector(
    (state: any) => state.auth
  );

  useEffect(() => {
    if (success) {
      if (actionType === "verifyForgotPasswordOtp/fulfilled") {
        router.replace("/(auth)/forgot-password/set-new-password");
      } else if (actionType === "forgotPassword/fulfilled") {
        // Show success message for resend
        Toast.show({
          type: "success",
          text1: "OTP has been resent to your email",
          position: "bottom",
        });
      }
    }

    if (error) {
      Toast.show({
        type: "error",
        text1: error,
        position: "bottom",
      });
    }

    // Only reset if not a resend action
    if (actionType !== "forgotPassword/fulfilled") {
      dispatch(reset());
    }
  }, [error, success, dispatch, actionType]);

  const handleOTPComplete = (otp: string) => {
    // @ts-ignore
    dispatch(verifyForgotPasswordOtp({ otp }));
  };

  const handleResendOTP = () => {
    if (email) {
      // @ts-ignore
      dispatch(forgotPassword({ email }));

      // Show success message
      Toast.show({
        type: "success",
        text1: "OTP resent successfully!",
        position: "bottom",
      });
    } else {
      Toast.show({
        type: "error",
        text1: "Email not found. Please go back and try again.",
        position: "bottom",
      });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <OTPInput
        length={6}
        onComplete={handleOTPComplete}
        email={email}
        onResend={handleResendOTP}
        expiryTime={60}
        onBack={() => router.replace("/(auth)/forgot-password")}
        initialValue={""}
        title="Forgot Password"
        isLoading={isLoading}
      />
    </SafeAreaView>
  );
}
