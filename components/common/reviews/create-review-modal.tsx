import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import RoundBtn from "../buttons/round-btn";

const { width } = Dimensions.get("window");

interface RatingModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmitRating: (rating: number, feedback: string) => void;
  isLoading: boolean;
  isCreateCourseReviewSuccess: boolean;
}

const RatingModal: React.FC<RatingModalProps> = ({
  visible,
  onClose,
  onSubmitRating,
  isLoading,
  isCreateCourseReviewSuccess,
}) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (isCreateCourseReviewSuccess) {
      onClose();
      setRating(0);
      setFeedback("");
    }
  }, [isCreateCourseReviewSuccess]);

  const handleStarPress = (starIndex: number) => {
    setRating(starIndex + 1);
  };

  const handleSubmit = () => {
    onSubmitRating(rating, feedback);
    // onClose();
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => handleStarPress(index)}
        style={styles.starButton}
      >
        <Ionicons
          name="star"
          size={32}
          color={index < rating ? "#f59e0b" : "#D9D9D9"}
        />
      </TouchableOpacity>
    ));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View
          style={styles.modalContainer}
          className="bg-transparent/40 backdrop-blur-sm rounded-lg"
        >
          <Text style={styles.title}>Rate Us !</Text>
          <Text style={styles.subtitle}>How would you Love this Video ?</Text>

          <View style={styles.starsContainer}>{renderStars()}</View>

          <TextInput
            style={styles.feedbackInput}
            placeholder="Share your feedback.."
            placeholderTextColor="#999"
            value={feedback}
            onChangeText={setFeedback}
            multiline
            textAlignVertical="top"
          />
          {isLoading ? (
            <ActivityIndicator size="large" color="#007AFF" />
          ) : (
            <>
              {feedback.length > 0 && rating > 0 && (
                <RoundBtn
                  name="Submit"
                  onPress={handleSubmit}
                  isLoading={isLoading}
                  bgColor="bg-blue-500"
                  padding="p-2"
                />
              )}
              <TouchableOpacity style={styles.noThanksButton} onPress={onClose}>
                <Text style={styles.noThanksText}>No Thanks !</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContainer: {
    borderRadius: 16,
    padding: 24,
    width: width * 0.85,
    maxWidth: 320,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#CCCCCC",
    textAlign: "center",
    marginBottom: 24,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 24,
    gap: 8,
  },
  starButton: {
    padding: 4,
  },
  feedbackInput: {
    backgroundColor: "#404040",
    borderRadius: 8,
    padding: 16,
    width: "100%",
    height: 80,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 16,
  },
  noThanksButton: {
    backgroundColor: "transparent",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    width: "100%",
    alignItems: "center",
  },
  noThanksText: {
    color: "#CCCCCC",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default RatingModal;
