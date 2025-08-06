import { store } from "@/state/store";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { KeyboardProvider } from "react-native-keyboard-controller";
import "react-native-reanimated";
import { Provider } from "react-redux";
import ToastManager from "toastify-react-native";
import SafeScreen from "../components/common/SafeScreen";

import "@/global.css";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

const InitialLayout = () => {
  const [loaded] = useFonts({
    // SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    Urbanist: require("../assets/fonts/Urbanist[wght].ttf"),
  });

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <Provider store={store}>
      <KeyboardProvider>
        <SafeScreen>
          <Stack
            initialRouteName="index"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <ToastManager />
          <StatusBar style="auto" />
        </SafeScreen>
      </KeyboardProvider>
    </Provider>
  );
};

export default function RootLayout() {
  return <InitialLayout />;
}
