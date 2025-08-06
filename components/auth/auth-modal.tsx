import React from "react";
import { ActivityIndicator, View } from "react-native";
import Modal from "react-native-modal";

export default function AuthLoaderModal({ isVisible }: { isVisible: boolean }) {
  return (
    <Modal
      isVisible={isVisible}
      coverScreen={true}
      animationIn="fadeIn"
      animationOut="fadeOut"
      onBackdropPress={() => {}}
    >
      <View className="flex-1 items-center justify-center">
        {/* <View className="p-4 bg-white dark:bg-black rounded-lg"> */}
        <ActivityIndicator size="large" color="#fff" />
        {/* </View> */}
      </View>
    </Modal>
  );
}
