"use client";

import { SafeAreaView } from "react-native";

import AuthLoaderModal from "@/components/auth/auth-modal";
import OTPInput from "@/components/common/otp/otp-input";
import { reset, verifyOtp } from "@/state/auth/auth.slice";
import { router } from "expo-router";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function OTPScreen() {
  const dispatch = useDispatch();

  const {
    user,
    isVerify,
    success,
    isLoading,
    error,
    isSocialLogin,
    isVerifyingOtp,
  } = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (success && user) {
      // Toast.show({
      //   type: "success",
      //   text1: "Kindly check your email for OTP",
      //   position: "top",
      // });
      if (isSocialLogin) {
        if (user && user?.user_interest?.length > 0) {
          router.replace("/(dashboard)");
        } else {
          router.replace("/interests");
        }
      } else {
        router.replace("/interests");
      }
    }

    if (error) {
      Toast.show({
        type: "error",
        text1: error,
        position: "bottom",
      });
    }

    dispatch(reset());
  }, [user, isVerify, error, success, dispatch, isSocialLogin]);

  const handleOTPComplete = (otp: string) => {
    // @ts-ignore
    dispatch(verifyOtp({ otp }));
  };

  const handleResendOTP = () => {
    console.log("Resending OTP...");
    // Implement your resend logic here
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <OTPInput
        length={6}
        onComplete={handleOTPComplete}
        email={user?.email}
        onResend={handleResendOTP}
        expiryTime={60}
        onBack={() => router.replace("/(auth)/signup")}
        initialValue={""}
        title="For verification"
        isLoading={isVerifyingOtp}
      />

      <AuthLoaderModal isVisible={isVerifyingOtp} />
    </SafeAreaView>
  );
}
