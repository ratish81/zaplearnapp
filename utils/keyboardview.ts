import { Platform } from "react-native";

export const isPlatform = () => (Platform.OS === "ios" ? "padding" : "height");
