import { Certificate } from "@/types/certificates";
import { Ionicons } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import moment from "moment";
import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

const CertificateCard: React.FC<Certificate> = ({
  certificate_id,
  certificate_title,
  certificate_content,
  awarded_date,
  view_link,
  certificate_image,
  course_title,
  course_thumbnail,
}) => {
  const colorScheme = useColorScheme();
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewHTML, setPreviewHTML] = useState("");

  const processedContent = useMemo(() => {
    if (!certificate_content) return "";

    return certificate_content.replace(/<img[^>]*>/gi, "");
    // .replace(/<script[^>]*>.*?<\/script>/gi, "")
    // .replace(/src="http:/g, 'src="https:')
    // .replace(/style="[^"]*"/gi, "")
    // .substring(0, 800);
  }, [certificate_content]);

  const generateFastCertificateHTML = useCallback((): string => {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Georgia,serif;padding:20px;text-align:center;display:flex;align-items:center;justify-content:center;min-height:100vh}
.cert{background:white;border-radius:15px;padding:40px 30px;margin:0 auto;max-width:800px;box-shadow:0 10px 30px rgba(0,0,0,0.1);text-align:center}
.logo{margin-bottom:20px;text-align:center}
.logo img{max-width:150px;height:auto}
h1{color:#2c3e50;font-size:28px;margin:20px 0;text-transform:uppercase;letter-spacing:2px;border-bottom:3px solid #3498db;padding-bottom:10px;text-align:center}
h2{font-size:22px;margin:20px 0;font-style:italic;text-align:center}
p{color:#34495e;font-size:16px;line-height:1.6;margin:15px 0;text-align:center}
.date{color:#7f8c8d;font-size:12px;margin-top:30px;text-align:center}
.content{text-align:center;margin:20px 0}
img{max-width:100%;height:auto;display:block;margin:0 auto}
@media print{body{background:white;padding:0}}
</style></head><body>
<div class="cert">
<div class="logo">
<img src="https://learn.zaplearn.io/wp-content/uploads/2025/03/zap-learn-logo-png.png" alt="Logo" />
</div>
${
  processedContent
    ? `<div class="content">${processedContent}</div>`
    : `
<h1>Certificate of Completion</h1>
<h2>${certificate_title?.substring(0, 100) || "Course Certificate"}</h2>
<p>This certifies that the course has been successfully completed with excellence.</p>
<p><strong>Course:</strong> ${
        course_title || certificate_title || "Professional Course"
      }</p>
`
}`;
  }, [certificate_title, course_title, processedContent]);

  // Change the design to the default design
  //   const generateFastCertificateHTML = useCallback((): string => {
  //     return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  // *{margin:0;padding:0;box-sizing:border-box}
  // body{font-family:Georgia,serif;padding:20px;text-align:center;display:flex;align-items:center;justify-content:center;min-height:100vh}
  // .cert{background:white;border-radius:15px;padding:40px 30px;margin:0 auto;max-width:800px;box-shadow:0 10px 30px rgba(0,0,0,0.1);text-align:center}
  // .logo{margin-bottom:20px;text-align:center}
  // .logo img{max-width:150px;height:auto}
  // h1{color:#2c3e50;font-size:28px;margin:20px 0;text-transform:uppercase;letter-spacing:2px;border-bottom:3px solid #3498db;padding-bottom:10px;text-align:center}
  // h2{font-size:22px;margin:20px 0;font-style:italic;text-align:center}
  // p{color:#34495e;font-size:16px;line-height:1.6;margin:15px 0;text-align:center}
  // .date{color:#7f8c8d;font-size:12px;margin-top:30px;text-align:center}
  // .content{text-align:center;margin:20px 0}
  // img{max-width:100%;height:auto;display:block;margin:0 auto}
  // @media print{body{background:white;padding:0}}
  // </style></head><body>
  // <div class="cert">
  // <div class="logo">
  // <img src="https://learn.zaplearn.io/wp-content/uploads/2025/03/zap-learn-logo-png.png" alt="Logo" />
  // </div>
  // ${
  //   processedContent
  //     ? `<div class="content">${processedContent}</div>`
  //     : `
  // <h1>Certificate of Completion</h1>
  // <h2>${certificate_title?.substring(0, 100) || "Course Certificate"}</h2>
  // <p>This certifies that the course has been successfully completed with excellence.</p>
  // <p><strong>Course:</strong> ${
  //         course_title || certificate_title || "Professional Course"
  //       }</p>
  // `
  // }
  // <div class="date">Certificate awarded on: ${moment(awarded_date).format(
  //       "MMMM DD, YYYY"
  //     )}</div>
  // </div></body></html>`;
  //   }, [certificate_title, course_title, processedContent, awarded_date]);

  const previewCertificate = () => {
    setPreviewHTML(generateFastCertificateHTML());
    setShowPreview(true);
  };

  const downloadCertificate = async () => {
    if (!certificate_id) {
      Alert.alert("Error", "Certificate not available");
      return;
    }

    if (isDownloading) return;
    setIsDownloading(true);

    try {
      const { uri } = await Print.printToFileAsync({
        html: generateFastCertificateHTML(),
        base64: false,
        width: 612,
        height: 792,
        margins: { left: 20, top: 20, right: 20, bottom: 20 },
      });

      const safeTitle = (certificate_title || "Certificate")
        .replace(/[^a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "_")
        .substring(0, 30);

      const timestamp = moment().format("YYYYMMDD_HHmm");
      const fileName = `${safeTitle}_${timestamp}.pdf`;

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: "application/pdf",
          dialogTitle: "Save Certificate",
          UTI: "com.adobe.pdf",
        });
      } else {
        Alert.alert("Success", "Certificate generated successfully!");
      }
    } catch (error) {
      console.error("Certificate generation error:", error);

      const errorMessage =
        error instanceof Error && error.message.includes("Network")
          ? "Network error. Check connection and retry."
          : "Failed to generate certificate. Please try again.";

      Alert.alert("Error", errorMessage);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <TouchableOpacity
        className="bg-gray-100 dark:bg-dark rounded-xl my-1 shadow-sm"
        onPress={previewCertificate}
        activeOpacity={0.7}
        disabled={isDownloading}
      >
        <View className="flex-row items-center p-4">
          <Image
            source={{ uri: course_thumbnail }}
            className="w-12 h-12 rounded-lg mr-3"
            defaultSource={require("../../../assets/images/bootsplash/logo.png")}
          />

          <View className="flex-1">
            <Text
              className="text-sm font-bold text-gray-900 dark:text-white mb-1"
              numberOfLines={2}
            >
              {certificate_title}
            </Text>
            <Text className="text-xs text-gray-500 dark:text-gray-400">
              Completed - {moment(awarded_date).format("DD MMM, YYYY")}
            </Text>
          </View>

          <View className="flex-row items-center gap-2">
            <TouchableOpacity
              className="flex-row items-center px-3 py-2 bg-green-600 rounded-lg shadow-sm"
              onPress={previewCertificate}
              activeOpacity={0.8}
            >
              <Ionicons name="eye-outline" size={16} color="white" />
              {/* <Text className="text-white text-xs font-medium ml-1">
                Preview
              </Text> */}
            </TouchableOpacity>

            <TouchableOpacity
              className={`flex-row items-center px-3 py-2 rounded-lg shadow-sm ${
                isDownloading ? "bg-blue-400" : "bg-blue-600"
              }`}
              onPress={downloadCertificate}
              disabled={isDownloading}
              activeOpacity={0.8}
            >
              {isDownloading ? (
                <>
                  <ActivityIndicator size={16} color="white" />
                  <Text className="text-white text-xs font-medium ml-1">
                    Downloading...
                  </Text>
                </>
              ) : (
                <>
                  <Ionicons name="download-outline" size={16} color="white" />
                  {/* <Text className="text-white text-xs font-medium ml-1">
                    Download
                  </Text> */}
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>

      {/* Certificate Preview Modal */}
      <Modal
        visible={showPreview}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: colorScheme === "dark" ? "#1f2937" : "#f9fafb",
          }}
        >
          <StatusBar
            barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
            backgroundColor={colorScheme === "dark" ? "#1f2937" : "#f9fafb"}
          />

          {/* Header with Close Button */}
          <View className="flex-row items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <Text className="text-lg font-semibold text-gray-900 dark:text-white">
              Certificate Preview
            </Text>

            <TouchableOpacity
              onPress={() => setShowPreview(false)}
              className="flex-row items-center px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg"
              activeOpacity={0.7}
            >
              <Ionicons
                name="close"
                size={20}
                color={colorScheme === "dark" ? "#ffffff" : "#374151"}
              />
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
                Close
              </Text>
            </TouchableOpacity>
          </View>

          {/* WebView Content */}
          <View style={{ flex: 1 }}>
            <WebView
              originWhitelist={["*"]}
              source={{ html: previewHTML }}
              style={{ flex: 1 }}
              scalesPageToFit
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
            />
          </View>

          {/* Bottom Action Bar */}
          <View className="flex-row items-center justify-center px-4 py-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <TouchableOpacity
              className={`flex-row items-center px-6 py-3 rounded-lg ${
                isDownloading ? "bg-blue-400" : "bg-blue-600"
              }`}
              onPress={downloadCertificate}
              disabled={isDownloading}
              activeOpacity={0.8}
            >
              {isDownloading ? (
                <>
                  <ActivityIndicator size={20} color="white" />
                  <Text className="text-white text-sm font-semibold ml-2">
                    Downloading...
                  </Text>
                </>
              ) : (
                <>
                  <Ionicons name="download-outline" size={20} color="white" />
                  <Text className="text-white text-sm font-semibold ml-2">
                    Download Certificate
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
};

export default CertificateCard;
