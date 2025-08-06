import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CourseCompletedModalProps {
  visible: boolean;
  onClose: () => void;
}

const CourseCompletedModal: React.FC<CourseCompletedModalProps> = ({
  visible,
  onClose,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => onClose()}
    >
      <View style={styles.overlay}>
        <View className="flex justify-center items-center">
          <View className="flex justify-center items-center">
            <Text className="text-white text-2xl font-bold">
              Course Completed!
            </Text>
            <Text className="text-white my-4">
              Discover more course and enrol on any
            </Text>
          </View>
          <TouchableOpacity
            className="bg-primary w-[200px] h-[50px] items-center justify-center rounded-lg"
            onPress={() => onClose()}
          >
            <Text className="text-white text-xl">Discover More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CourseCompletedModal;
