import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
import BusinessSelect from "@/components/common/business/business-select";
import BusinessFunctionSelector from "@/components/common/business/business-selector";
import RoundBtn from "@/components/common/buttons/round-btn";
import Input from "@/components/common/inputs/default-input";
import { InterestChip } from "@/components/common/interests/interest-ship";
import GoBack from "@/components/common/layout/go-back";
import { getMyInterests } from "@/state/interests/interests.slice";
import {
  getUserProfile,
  reset,
  updateUserProfile,
} from "@/state/profile/profile.slice";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

type BusinessFunction = "HR" | "Finance" | "Sales";

export default function UpdateProfileScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { isLoading, error, success, profile } = useSelector(
    (state: any) => state.profile
  );

  const { interests } = useSelector((state: any) => state.interests);

  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [selectedFunction, setSelectedFunction] =
    useState<BusinessFunction | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [department, setDepartment] = useState("");
  const [isError, setIsError] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Initial data fetch
  useEffect(() => {
    if (!profile) {
      dispatch(getUserProfile() as any);
    }
    dispatch(getMyInterests() as any);
  }, []);

  // Handle API response
  useEffect(() => {
    if (success) {
      Toast.show({
        type: "success",
        text1: "Profile updated successfully",
        position: "bottom",
      });
      // router.push("/(dashboard)");
      // @ts-ignore
      dispatch(getUserProfile());
    }

    if (error) {
      Toast.show({
        type: "error",
        text1: error,
        position: "bottom",
      });
    }

    dispatch(reset());
  }, [success, error]);

  // Load profile into state - Fixed initialization
  useEffect(() => {
    if (profile) {
      setName(profile?.name || "");
      setEmail(profile?.email || "");
      setCompanyName(profile?.company || "");
      setDepartment(profile?.department || "");
      setSelectedFunction(profile?.business_function || null);

      // Fixed: Handle both user_interests and interests arrays properly
      const userInterestTitles = profile?.user_interests || [];
      const profileInterestTitles =
        profile?.interests?.map((i: any) => i.title) || [];

      // Combine and deduplicate interests
      const allInterests = [
        ...new Set([...userInterestTitles, ...profileInterestTitles]),
      ];
      setSelectedInterests(allInterests);
    }
  }, [profile]);

  const handleOpenBottomSheet = () => setIsBottomSheetVisible(true);
  const handleCloseBottomSheet = () => setIsBottomSheetVisible(false);

  const handleSubmit = (businessFunction: BusinessFunction) => {
    setSelectedFunction(businessFunction);
    handleCloseBottomSheet();
  };

  const handleUpdateProfile = () => {
    dispatch(
      // @ts-ignore
      updateUserProfile({
        full_name: name,
        email,
        company: companyName,
        department,
        business_function: selectedFunction,
        // Fixed: Send only the selected interests, not combined with existing ones
        user_interests: selectedInterests,
      })
    );
    const timer = setTimeout(() => {
      router.back();
    }, 1000);
    return () => clearTimeout(timer);
  };

  // Fixed: Toggle function now works correctly
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  // Helper function to check if interest is selected
  const isInterestSelected = (interestTitle: string) => {
    return selectedInterests.includes(interestTitle);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white dark:bg-black"
    >
      <View className="flex-1 p-5 justify-start gap-5 bg-white dark:bg-black text-black dark:text-white">
        <GoBack onPress={() => router.back()} title="Edit Profile" />

        <View className="w-full gap-4 mb-24">
          <Input
            placeholder="Name"
            iconName="person"
            value={name}
            error={isError === "name" && name.length < 6}
            onChangeText={setName}
          />
          <Input
            placeholder="Email"
            iconName="mail"
            value={email}
            error={isError === "email" && email.length < 6}
            onChangeText={setEmail}
          />
          <Input
            placeholder="Company Name"
            iconName="business"
            value={companyName}
            error={isError === "companyName" && companyName.length < 6}
            onChangeText={setCompanyName}
          />
          <Input
            placeholder="Department"
            iconName="people"
            value={department}
            error={isError === "department" && department.length < 6}
            onChangeText={setDepartment}
          />

          <BusinessSelect
            placeholder="Business Function"
            value={selectedFunction || ""}
            onChangeText={handleOpenBottomSheet}
            iconName="briefcase"
          />

          <View className="w-full bg-input p-4 rounded-lg dark:bg-dark">
            <View className="w-full mb-6 flex-row items-center gap-4">
              <Ionicons name="layers-sharp" size={24} color="gray" />
              <Text className="text-base font-medium dark:text-white">
                Interests
              </Text>
              <Ionicons
                name="pencil"
                size={24}
                color="gray"
                className="ml-auto"
              />
            </View>

            <View className="w-full flex-row items-start flex-wrap">
              {interests?.map((interest: { id: string; title: string }) => (
                <InterestChip
                  key={interest.id}
                  label={interest.title}
                  selected={isInterestSelected(interest.title)}
                  onPress={() => toggleInterest(interest.title)}
                />
              ))}
            </View>
          </View>
        </View>

        {isLoading ? (
          <View className="w-full items-center justify-center">
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        ) : (
          <RoundBtn
            bgColor="bg-primary"
            name="Save"
            onPress={handleUpdateProfile}
          />
        )}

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
      </View>
    </ScrollView>
  );
}
