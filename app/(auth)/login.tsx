import AuthGoback from "@/components/auth/auth-goback";
import AuthLoaderModal from "@/components/auth/auth-modal";
import SocialLoginLineGrid from "@/components/auth/social-login-line-grid";
import RoundBtn from "@/components/common/buttons/round-btn";
import Input from "@/components/common/inputs/default-input";
import Title from "@/components/common/typography/title";
import { login, reset } from "@/state/auth/auth.slice";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function LoginScreen() {
  const theme = useColorScheme();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isError, setIsError] = useState<string>("");
  const [isPending, setIsPending] = useState<boolean>(false);

  const router = useRouter();
  const dispatch = useDispatch();

  const { isLoading, isLoggingIn, error, success } = useSelector(
    (state: any) => state.auth
  );

  useEffect(() => {
    if (success) {
      Toast.show({
        type: "success",
        text2: "Login successful",
        position: "bottom",
      });
      router.replace("/(dashboard)");
      setEmail("");
      setPassword("");
    }

    if (error) {
      if (Platform.OS === "ios") {
        Alert.alert("Error", error);
      } else {
        Toast.show({
          type: "error",
          text2: error,
          position: "bottom",
        });
      }
    }

    // @ts-ignore
    dispatch(reset());
  }, [success, error, dispatch, router]);

  const handleLogin = () => {
    if (email.length < 6) {
      setIsError("email");
      return;
    }
    if (password.length < 6) {
      setIsError("password");
      return;
    }
    setIsError(""); // Clear errors if validation passes
    // @ts-ignore
    dispatch(login({ email, password }));
    // router.replace("/(auth)/otp");
  };

  return (
    <View className="flex-1 p-5  bg-white dark:bg-black">
      <View className="flex-1   flex-col gap-5 bg-white dark:bg-black text-black dark:text-white">
        <View>
          <AuthGoback goBack={() => router.replace("/(auth)/auth-select")} />
        </View>
        <Title>Sign in to your Account</Title>
        <View className="w-full gap-4 my-6">
          <Input
            placeholder="Email"
            iconName="mail"
            isEmail={true}
            value={email}
            onChangeText={setEmail}
            error={isError === "email" && email.length < 6}
          />
          {isError === "email" && email.length < 6 && (
            <Text
              className={`${
                theme === "dark" ? "text-red-400" : "text-red-500"
              } text-sm -mt-2 ml-2`}
            >
              Please enter a valid email address
            </Text>
          )}

          <Input
            placeholder="Password"
            iconName="lock-closed"
            isEmail={false}
            keyboardType="default"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={isError === "password" && password.length < 6}
          />
          {isError === "password" && password.length < 6 && (
            <Text
              className={`${
                theme === "dark" ? "text-red-400" : "text-red-500"
              } text-sm -mt-2 ml-2`}
            >
              Please enter a valid password
            </Text>
          )}

          {/* <View className="flex flex-row items-center gap-2">
          <Checkbox
            className=" active:bg-dark rounded-md"
            value={isChecked}
            onValueChange={setChecked}
          />
          <Text className="text-secondary dark:text-gray-700">Remember me</Text>
        </View> */}
        </View>
        {error && (
          <Text className="text-red-500">
            {"Invalid email or password, try again"}
          </Text>
        )}
        <RoundBtn
          bgColor="bg-primary"
          name="Sign In"
          onPress={handleLogin}
          isDisabled={!email || !password || isLoading}
          isLoading={isLoading}
        />
        <View className="w-full flex flex-row items-center justify-end gap-2">
          <TouchableOpacity
            onPress={() => router.replace("/(auth)/forgot-password")}
          >
            <Text className="text-primary">Forgot Password?</Text>
          </TouchableOpacity>
        </View>
        <View className="w-full my-6 flex flex-row items-center justify-center gap-2">
          <View className="w-[30%] border-b border-secondary/50 dark:border-gray-700"></View>
          <Text className="text-[#616161] font-semibold dark:text-white">
            or continue with
          </Text>
          <View className="w-[30%] border-b border-secondary/50 dark:border-gray-700"></View>
        </View>
        <SocialLoginLineGrid dispatch={dispatch} setIsPending={setIsPending} />
        <View className="w-full mt-6 flex flex-row items-center justify-center gap-2">
          <Text className="text-secondary dark:text-white">
            Don&apos;t have an account?
          </Text>
          <TouchableOpacity onPress={() => router.replace("/(auth)/signup")}>
            <Text className="text-primary">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
      <AuthLoaderModal isVisible={isLoggingIn || isLoading || isPending} />
    </View>
  );
}
