import { useLocalSearchParams, useRouter } from "expo-router";
import {  SafeAreaView } from "react-native";
import WebView from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";
import GoBack from "@/components/common/layout/go-back";

const WebViewScreen = () => {
  const { url, title } = useLocalSearchParams();
  const router = useRouter();

  if (!url) return null;

  return (
    <SafeAreaView style={{flex:1}} className="bg-white dark:bg-black" >
    <GoBack title={title}  />
      <WebView source={{ uri: url as string }} />
    </SafeAreaView>
  );
};

export default WebViewScreen;

