import AuthGoback from "@/components/auth/auth-goback";
import AuthLoaderModal from "@/components/auth/auth-modal";
import SocialLoginLineGrid from "@/components/auth/social-login-line-grid";
import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
import BusinessFunctionSelector from "@/components/common/business/business-selector";
import RoundBtn from "@/components/common/buttons/round-btn";
import Input from "@/components/common/inputs/default-input";
import Title from "@/components/common/typography/title";
import { register, reset } from "@/state/auth/auth.slice";
import { Ionicons } from "@expo/vector-icons";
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

type BusinessFunction = "HR" | "Finance" | "Sales";

export default function SignUpScreen() {
  const theme = useColorScheme();
  const router = useRouter();
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [selectedFunction, setSelectedFunction] =
    useState<BusinessFunction | null>(null);

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPending, setIsPending] = useState<boolean>(false);

  const dispatch = useDispatch();

  const { isLoading, isRegistering, error, success, isSocialLogin, user } =
    useSelector((state: any) => state.auth);

  useEffect(() => {
    if (success) {
      if (isSocialLogin) {
        if (user && user?.user_interest?.length > 0) {
          router.replace("/(dashboard)");
        } else {
          router.replace("/interests");
        }
      } else {
        setEmail("");
        setPassword("");
        router.replace("/(auth)/otp");
      }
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

    dispatch(reset());
  }, [success, error, dispatch, router, isSocialLogin, user]);

  const handleOpenBottomSheet = () => {
    setIsBottomSheetVisible(true);
  };

  const handleCloseBottomSheet = () => {
    setIsBottomSheetVisible(false);
  };

  const handleSubmit = (businessFunction: BusinessFunction) => {
    setSelectedFunction(businessFunction);
    handleCloseBottomSheet();
  };

  const validateField = (field: string, value: string) => {
    if (!value || value.trim() === "") {
      return `${field} is required`;
    }
    if (field === "email" && !/\S+@\S+\.\S+/.test(value)) {
      return "Please enter a valid email";
    }
    if (
      (field === "password" || field === "confirmPassword") &&
      value.length < 6
    ) {
      return "Password must be at least 6 characters";
    }
    if (field === "confirmPassword" && password !== confirmPassword) {
      return "Passwords do not match";
    }
    return "";
  };

  const handleSignUp = () => {
    const newErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      password: validateField("password", password),
      confirmPassword: validateField("confirmPassword", confirmPassword),
      selectedFunction: !selectedFunction
        ? "Please select a business function"
        : "",
    };

    setErrors(newErrors);

    // Check if there are any errors
    const hasErrors = Object.values(newErrors).some((error) => error !== "");
    if (hasErrors) {
      return;
    }

    dispatch(
      // @ts-ignore
      register({
        name,
        email,
        password,
        confirm_password: confirmPassword,
        business_function: selectedFunction || "HR",
      })
    );
  };

  return (
    <View className=" flex-1 justify-between bg-white dark:bg-black">
      <View className="flex-1 p-5  flex flex-col gap-5 bg-white dark:bg-black text-black dark:text-white">
        <View>
          <AuthGoback goBack={() => router.replace("/(auth)/auth-select")} />
        </View>
        <Title>Create your Account</Title>
        <View className="w-full gap-4 my-2">
          <Input
            placeholder="Name"
            iconName="person"
            value={name}
            error={errors.name}
            onChangeText={(text) => {
              setName(text);
              if (errors.name) {
                setErrors({ ...errors, name: "" });
              }
            }}
          />
          <Input
            placeholder="Email"
            iconName="mail"
            value={email}
            error={errors.email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) {
                setErrors({ ...errors, email: "" });
              }
            }}
          />
          <Input
            placeholder="Password"
            iconName="lock-closed"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) {
                setErrors({ ...errors, password: "" });
              }
            }}
            error={errors.password}
            secureTextEntry
          />
          <Input
            placeholder="Confirm Password"
            iconName="lock-closed"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (errors.confirmPassword) {
                setErrors({ ...errors, confirmPassword: "" });
              }
            }}
            error={errors.confirmPassword}
            secureTextEntry
          />
          <TouchableOpacity
            onPress={handleOpenBottomSheet}
            className={`flex-row items-center gap-2 rounded-lg px-4 py-4 bg-input dark:bg-dark border ${
              errors.selectedFunction
                ? "border-red-500"
                : "border-gray-300 dark:border-gray-600"
            }`}
          >
            <Ionicons
              name="briefcase"
              size={20}
              color={theme === "dark" ? "#9CA3AF" : "#6B7280"}
            />
            <Text
              className={`flex-1 ml-2 text-base ${
                !selectedFunction
                  ? "text-gray-500"
                  : "text-black dark:text-white"
              }`}
            >
              {selectedFunction || "Business Function"}
            </Text>
            <Ionicons
              name="chevron-down"
              size={20}
              color={theme === "dark" ? "#9CA3AF" : "#6B7280"}
            />
          </TouchableOpacity>
          {errors.selectedFunction && (
            <Text className="text-red text-xs mt-1 ml-2">
              {errors.selectedFunction}
            </Text>
          )}
        </View>
        <RoundBtn
          name="Sign Up"
          isDisabled={
            !name ||
            !email ||
            !password ||
            !confirmPassword ||
            !selectedFunction ||
            password !== confirmPassword ||
            isLoading
          }
          onPress={handleSignUp}
          isLoading={isLoading}
        />
        <View className="w-full my-4 flex flex-row items-center justify-center gap-4">
          <View className="w-[30%] border-b border-[#EEEEEE] dark:border-white/40"></View>
          <Text className="text-[#616161] dark:text-white text-[14px] font-semibold">
            or continue with
          </Text>
          <View className="w-[30%] border-b border-[#EEEEEE] dark:border-white/40"></View>
        </View>
        <SocialLoginLineGrid dispatch={dispatch} setIsPending={setIsPending} />
      </View>
      <View className="flex  ">
        <View className="w-full  flex flex-row items-center justify-center gap-2">
          <Text className="text-secondary dark:text-white text-[12px] ">
            Already have an account?
          </Text>
          <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
            <Text className="text-primary">Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
      <BottomSheet
        isVisible={isBottomSheetVisible}
        onClose={handleCloseBottomSheet}
        enablePanDownToClose={false}
        height={420}
        padding="p-5"
      >
        <BusinessFunctionSelector
          onSubmit={handleSubmit}
          initialValue={selectedFunction || "HR"}
        />
      </BottomSheet>

      <AuthLoaderModal isVisible={isRegistering || isLoading || isPending} />
    </View>
  );
}
