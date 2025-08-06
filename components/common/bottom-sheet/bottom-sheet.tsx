import type React from "react";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const DRAG_THRESHOLD = 50;
const MAX_HEIGHT = SCREEN_HEIGHT * 0.85;

interface BottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  padding?: string;
  enablePanDownToClose?: boolean;
  avoidKeyboard?: boolean;
  height?: number;
}

export default function BottomSheet({
  isVisible,
  onClose,
  children,
  title,
  padding,
  enablePanDownToClose = true,
  avoidKeyboard = true,
  height,
}: BottomSheetProps) {
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [panEnabled, setPanEnabled] = useState(true);
  const [contentHeight, setContentHeight] = useState(0);

  // useEffect(() => {
  //   const keyboardDidShowListener = Keyboard.addListener(
  //     Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
  //     (e) => {
  //       setKeyboardHeight(e.endCoordinates.height);
  //       setKeyboardVisible(true);
  //       setPanEnabled(false);
  //     }
  //   );

  //   const keyboardDidHideListener = Keyboard.addListener(
  //     Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
  //     () => {
  //       setKeyboardHeight(500);
  //       setKeyboardVisible(false);
  //       setPanEnabled(true);
  //     }
  //   );

  //   return () => {
  //     keyboardDidShowListener.remove();
  //     keyboardDidHideListener.remove();
  //   };
  // }, []);

  useEffect(() => {
    if (isVisible) {
      // Slide up animation
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    } else {
      // Slide down animation
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible, translateY]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt, gestureState) => {
        // Only respond to pan gestures if enabled and not on scrollable content
        return enablePanDownToClose && panEnabled;
      },
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Only respond to downward gestures and when pan is enabled
        return (
          enablePanDownToClose &&
          panEnabled &&
          gestureState.dy > 0 &&
          Math.abs(gestureState.dy) > Math.abs(gestureState.dx)
        );
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0 && panEnabled) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (!panEnabled) return;

        if (gestureState.dy > DRAG_THRESHOLD) {
          // User dragged down past threshold, close the sheet
          onClose();
        } else {
          // Snap back to open position
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 50,
            friction: 7,
          }).start();
        }
      },
      onPanResponderTerminationRequest: () => true,
    })
  ).current;

  const handleContentLayout = (event: any) => {
    const { height: layoutHeight } = event.nativeEvent.layout;
    setContentHeight(layoutHeight);
  };

  if (!isVisible) return null;

  const getBottomSheetHeight = () => {
    if (isKeyboardVisible && avoidKeyboard) {
      const availableHeight =
        SCREEN_HEIGHT - keyboardHeight - (Platform.OS === "ios" ? 50 : 80);
      if (height) {
        return Math.min(height, availableHeight);
      }
      return Math.min(contentHeight || 300, availableHeight);
    }

    if (height) {
      return Math.min(height, MAX_HEIGHT);
    }

    const calculatedHeight = contentHeight > 0 ? contentHeight + 100 : 300;
    return Math.min(calculatedHeight, MAX_HEIGHT);
  };

  const dynamicHeight = getBottomSheetHeight();

  const bottomSheetStyle = [
    styles.bottomSheet,
    {
      transform: [{ translateY }],
      height: dynamicHeight,
    },
  ];

  return (
    <Modal
      transparent
      visible={isVisible}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 500 : 0}
      >
        <Pressable
          style={StyleSheet.absoluteFillObject}
          className="bg-black/50"
          onPress={onClose}
        />

        <Animated.View
          className="bg-white dark:bg-black absolute bottom-0 w-full"
          style={bottomSheetStyle}
        >
          <View
            className="items-center pt-3 pb-2"
            {...(enablePanDownToClose ? panResponder.panHandlers : {})}
          >
            <View className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
          </View>

          {title && (
            <View className="px-6 pb-2">
              <Text className="text-xl font-bold text-gray-900 dark:text-white">
                {title}
              </Text>
            </View>
          )}

          <View
            className={`flex-1 ${padding ? padding : ""}`}
            onLayout={height ? undefined : handleContentLayout}
          >
            {children}
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bottomSheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 300,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
