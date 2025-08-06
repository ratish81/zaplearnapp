import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { Share, StyleSheet, useColorScheme } from "react-native";
import { SettingsItem } from "../types/settings";

export const useSettings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigation = useNavigation<any>();

  const appStoreUrl = "https://apps.apple.com/app/id1662226629";

  const colorScheme = useColorScheme();

  useEffect(() => {
    AsyncStorage.getItem("darkMode").then((value) => {
      if (value === "true" || colorScheme === "dark") {
        setDarkMode(true);
      } else {
        setDarkMode(false);
      }
    });
  }, [colorScheme]);

  const handlePrivacyPolicy = () => {
    navigation.navigate("webview-screen", {
      title: "Privacy Policy",
      url: "https://learn.zaplearn.io/privacy-policy/",
    });
  };

  const handleTermsAndConditions = () => {
    navigation.navigate("webview-screen", {
      title: "Terms and Conditions",
      url: "https://learn.zaplearn.io/terms-and-condition/", // Replace with actual Terms & Conditions URL
    });
  };

  const handleShareApp = () => {
    Share.share({
      title: "Share this app",
      url: appStoreUrl,
    });
  };

  const handleDarkModeToggle = (value: boolean) => {
    setDarkMode(value);
    AsyncStorage.setItem("darkMode", value ? "true" : "false");
  };

  const handleLogout = () => {
    setIsLoggingOut(!isLoggingOut);
  };

  const settingsItems: SettingsItem[] = [
    {
      id: "1",
      title: "Privacy Policy",
      icon: "shield-outline",
      type: "navigation",
      onPress: handlePrivacyPolicy,
    },
    {
      id: "2",
      title: "Terms And Conditions",
      icon: "document-text-outline",
      type: "navigation",
      onPress: handleTermsAndConditions,
    },
    {
      id: "3",
      title: "Share this app",
      icon: "share-outline",
      type: "navigation",
      onPress: handleShareApp,
    },
    {
      id: "4",
      title: "Dark Mode",
      icon: "eye-outline",
      type: "toggle",
      value: darkMode,
      onToggle: handleDarkModeToggle,
    },
    {
      id: "5",
      title: "Logout",
      icon: "log-out-outline",
      type: "action",
      color: "red",
      onPress: handleLogout,
    },
  ];

  return {
    settingsItems,
    darkMode,
    isLoggingOut,
    handleLogout,
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
