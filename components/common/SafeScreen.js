import React from "react";
import { useColorScheme, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const SafeScreen = ({ children }) => {
  const theme = useColorScheme();
  const backgroundColor = theme === "dark" ? "bg-black" : "bg-white"; // Adjust colors as needed
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        flex: 1,
      }}
      className={`${backgroundColor}`}
    >
      {children}
    </View>
  );
};

export default SafeScreen;
