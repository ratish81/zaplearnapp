"use client";

import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import RoundBtn from "../buttons/round-btn";
import GoBack from "../layout/go-back";

const StyledView = View;
const StyledText = Text;
const StyledPressable = Pressable;
const StyledTextInput = TextInput;

interface OTPInputProps {
  length: 4 | 6 | 8;
  onComplete: (otp: string) => void;
  email?: string;
  onResend?: () => void;
  expiryTime?: number; // in seconds
  onBack?: () => void;
  title?: string;
  initialValue?: string;
  isLoading: boolean;
}

export default function OTPInput({
  length = 6,
  onComplete,
  email = "ex***@gmail.com",
  onResend,
  expiryTime = 60,
  onBack,
  title = "",
  isLoading = false,
  initialValue = "",
}: OTPInputProps) {
  const router = useRouter();
  const theme = useColorScheme();
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const [timeLeft, setTimeLeft] = useState<number>(expiryTime);
  const [activeInput, setActiveInput] = useState<number>(0);
  const inputRefs = useRef<(TextInput | null)[]>(Array(length).fill(null));
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();

  useEffect(() => {
    if (initialValue) {
      const initialArray = initialValue?.split("")?.slice(0, length);
      const newOtp = [...Array(length).fill("")];
      initialArray?.forEach((digit, index) => {
        newOtp[index] = digit;
      });
      setOtp(newOtp);
      setActiveInput(Math.min(initialArray?.length || 0, length - 1));
    }
  }, [initialValue, length]);

  const handleSendOtp = () => {
    if (onResend) {
      onResend();
      // Reset the timer when OTP is resent
      setTimeLeft(expiryTime);
    }
  };

  useEffect(() => {
    if (timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timeLeft]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) {
      text = text.charAt(text.length - 1);
    }

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveInput(index + 1);
    }

    if (newOtp.every((digit) => digit !== "") && !newOtp.includes("")) {
      onComplete(newOtp.join(""));
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveInput(index - 1);
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
    }
  };

  const handleFocus = (index: number) => {
    setActiveInput(index);
  };

  const handleVerify = () => {
    const otpValue = otp.join("");
    // if (otpValue.length === length && !otpValue.includes("")) {
    onComplete(otpValue);
    // } else {
    //   Animated.sequence([
    //     Animated.timing(shakeAnimation, {
    //       toValue: 10,
    //       duration: 50,
    //       useNativeDriver: true,
    //     }),
    //     Animated.timing(shakeAnimation, {
    //       toValue: -10,
    //       duration: 50,
    //       useNativeDriver: true,
    //     }),
    //     Animated.timing(shakeAnimation, {
    //       toValue: 10,
    //       duration: 50,
    //       useNativeDriver: true,
    //     }),
    //     Animated.timing(shakeAnimation, {
    //       toValue: 0,
    //       duration: 50,
    //       useNativeDriver: true,
    //     }),
    //   ]).start();
    // }
  };

  return (
    <StyledView className="flex-1 p-5 flex-col gap-[30px] bg-white dark:bg-black text-black dark:text-white">
      <StyledView className=" flex-row items-center gap-2 ">
        <GoBack
          title="Verify OTP"
          onPress={() => router.replace("/(auth)/forgot-password")}
        />
      </StyledView>

      <StyledView className="  flex-1 flex-col gap-[30px] ">
        <StyledText className="text-lg text-center  text-gray-500">
          Please enter the verification code we sent to your email{" "}
          {email.substring(0, 4) + "***" + email.split("@")[1]}
        </StyledText>
        <Animated.View
          style={{ transform: [{ translateX: shakeAnimation }] }}
          className="flex-row justify-center space-x-2 "
        >
          {Array.from({ length }).map((_, index) => (
            <StyledView
              key={index}
              className={`w-12 h-12 border rounded-lg mx-2 justify-center items-center ${
                index === activeInput
                  ? "border-blue-500 bg-blue-50 dark:border-blue-500 dark:bg-blue-50"
                  : "border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800"
              }`}
            >
              <StyledTextInput
                ref={(ref: any) => (inputRefs.current[index] = ref)}
                value={otp[index]}
                onChangeText={(text: any) => handleChange(text, index)}
                onKeyPress={(e: any) => handleKeyPress(e, index)}
                onFocus={() => handleFocus(index)}
                keyboardType="numeric"
                maxLength={1}
                selectTextOnFocus
                className="w-full h-full text-center text-xl font-bold border-0 outline-none rounded-lg dark:bg-dark dark:text-white"
                style={{ color: theme === "dark" ? "white" : "black" }}
              />
            </StyledView>
          ))}
        </Animated.View>

        <StyledView className="flex-row justify-end w-full mb-6">
          <StyledText
            className={theme === "dark" ? "text-white" : "text-black"}
          >
            {timeLeft > 0
              ? `Resend OTP in ${timeLeft}s`
              : "Didn't receive code?"}
          </StyledText>
          <StyledPressable
            onPress={handleSendOtp}
            disabled={timeLeft > 0}
            className={`${timeLeft > 0 ? "opacity-50" : ""}`}
          >
            <StyledText
              className={`ml-2 ${
                timeLeft > 0 ? "text-gray-400" : "text-blue-600"
              }`}
            >
              {timeLeft > 0 ? "" : "Resend"}
            </StyledText>
          </StyledPressable>
        </StyledView>

        {/* {isLoading ? (
          <View className="w-full flex justify-center items-center">
            <ActivityIndicator />
          </View>
        ) : ( */}
        <RoundBtn
          isLoading={isLoading}
          // isDisabled={isLoading || otp.join("").includes("")}
          name="Verify"
          bgColor="bg-primary"
          onPress={handleVerify}
        />
        {/* )} */}

        <StyledView className="flex-row gap-2 justify-center ">
          <StyledText className="text-gray-500 text-center">
            {formatTime(timeLeft)}
          </StyledText>
          <StyledText
            className={theme === "dark" ? "text-white" : "text-black"}
          >
            Second left
          </StyledText>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
