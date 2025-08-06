"use client";

import RoundBtn from "@/components/common/buttons/round-btn";
import { InterestChip } from "@/components/common/interests/interest-ship";
import SuccessAlert from "@/components/common/interests/success-alert";
import GoBack from "@/components/common/layout/go-back";

import {
  getMyInterests,
  reset,
  setMyInterests,
} from "@/state/interests/interests.slice";

import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

const StyledView = View;
const StyledText = Text;
const StyledPressable = Pressable;
const StyledScrollView = ScrollView;

interface InterestSelectorProps {
  onSubmit: (selectedInterests: string[]) => void;
  onBack?: () => void;
  minSelections?: number;
  initialSelections?: string[];
}

export default function InterestSelector({
  minSelections = 3,
  initialSelections = [],
}: InterestSelectorProps) {
  const [selectedInterests, setSelectedInterests] =
    useState<string[]>(initialSelections);
  const [isModalVisible, setModalVisible] = useState<boolean>(false);

  const router = useRouter();

  const dispatch = useDispatch();

  const { isLoading, isSaving, error, success, interests } = useSelector(
    (state: any) => state.interests
  );

  useEffect(() => {
    // @ts-ignore
    dispatch(getMyInterests());
  }, []);

  useEffect(() => {
    if (success) {
      setModalVisible(true);
    }

    if (error) {
      Toast.show({
        type: "error",
        text1: error,
      });
      dispatch(reset());
    }
  }, [success, error, dispatch]);

  const handleModalHide = () => {
    setModalVisible(false);
    // The navigation is now handled in the handleSubmit function
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = () => {
    if (selectedInterests.length >= minSelections) {
      // Show the modal
      setModalVisible(true);
      // Set a timeout to navigate after 5 seconds
      const timer = setTimeout(() => {
        // @ts-ignore
        dispatch(setMyInterests(selectedInterests));
        // Navigate to dashboard after successful submission
        router.replace("/(dashboard)");
      }, 5000);

      // Clean up the timer if the component unmounts
      return () => clearTimeout(timer);
    }
  };

  const isSubmitEnabled = selectedInterests.length >= minSelections;

  return (
    <StyledView className="flex-1 flex-col  gap-5 bg-white dark:bg-black p-5">
      <StyledView className=" flex-row items-center gap-2">
        <GoBack title="Choose Your Interest" />
      </StyledView>

      {/* Subtitle */}
      <StyledText className="text-gray-600 mb-6 dark:text-gray-400">
        Choose your interests and get the best video recommendations
      </StyledText>

      {/* Selection Counter */}
      <StyledView className="mb-2">
        <StyledText className="text-gray-600 dark:text-gray-400">
          Selected: {selectedInterests.length}
          {minSelections > 0 && ` (minimum ${minSelections})`}
        </StyledText>
      </StyledView>

      {/* Interests Grid */}
      <StyledScrollView className="mb-6" showsVerticalScrollIndicator={false}>
        <StyledView className="flex-row flex-wrap">
          {isLoading ? (
            <ActivityIndicator size="large" color="primary" />
          ) : (
            <>
              {interests?.map((interest: { id: string; title: string }) => (
                <InterestChip
                  key={interest?.id}
                  label={interest?.title}
                  selected={selectedInterests.includes(interest?.title)}
                  onPress={() => toggleInterest(interest?.title)}
                />
              ))}
            </>
          )}
        </StyledView>
      </StyledScrollView>

      {/* Continue Button */}
      <RoundBtn
        isDisabled={
          isLoading || isSaving || selectedInterests.length < minSelections
        }
        isLoading={isSaving}
        bgColor="bg-primary"
        name="Continue"
        onPress={handleSubmit}
      />

      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}
        onModalHide={handleModalHide}
        animationIn="fadeIn"
        animationOut="fadeOut"
        backdropTransitionOutTiming={0}
        hideModalContentWhileAnimating
      >
        <SuccessAlert />
      </Modal>
    </StyledView>
  );
}
