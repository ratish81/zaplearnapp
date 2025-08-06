import { HomeLessonVideo } from "@/types/lessons";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  Alert,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function VideoIconControls({
  item,
  onShowComments,
  onLikeOrUnlikeLesson,
}: {
  item: HomeLessonVideo;
  onShowComments: () => void;
  onLikeOrUnlikeLesson: () => void;
}) {
  const [isLiked, setIsLiked] = useState(item?.is_liked);

  const generateShareUrl = () => {
    return `https://learn.zaplearn.io/courses/details/${item?.course_id}?lesson_id=${item?.id}`;
  };

  const handleLike = useCallback(() => {
    onLikeOrUnlikeLesson();
    setIsLiked(!isLiked);
  }, [onLikeOrUnlikeLesson, isLiked]);

  const handleShare = useCallback(async () => {
    try {
      const shareUrl = generateShareUrl();

      if (Platform.OS === "ios") {
        await Share.share({
          title: "Check out this lesson on ZapLearn",
          message: `${item?.title || "Check out this lesson"}`,
          url: shareUrl,
        });
      } else {
        await Share.share({
          title: "Check out this lesson on ZapLearn",
          message: `${item?.title || "Check out this lesson"}\n\n${shareUrl}`,
        });
      }
    } catch (error) {
      console.error("Share error:", error);
      Alert.alert(
        "Share Error",
        "Unable to share this lesson. Please try again."
      );
    }
  }, [item?.course_id, item?.id, item?.title]);

  return (
    <View className="absolute right-0 bottom-28" style={styles.engagementStats}>
      {/* Likes */}
      <View className="items-center mb-4">
        <TouchableOpacity
          className="mb-1 p-2"
          onPress={handleLike}
          style={[styles.iconContainer]}
        >
          <Ionicons
            name={isLiked || item?.is_liked ? "heart" : "heart-outline"}
            size={28}
            color={isLiked || item?.is_liked ? "#FF4D67" : "#ffffff"}
            style={styles.iconWithShadow}
          />
        </TouchableOpacity>
        <Text
          className="text-white text-sm font-medium"
          style={styles.textWithShadow}
        >
          {item?.likes_count}
        </Text>
      </View>

      {/* Comments */}
      <View className="items-center mb-4">
        <TouchableOpacity
          className="mb-1 p-2"
          onPress={onShowComments}
          style={[styles.iconContainer]}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={28}
            color="#ffffff"
            style={styles.iconWithShadow}
          />
        </TouchableOpacity>
        <Text
          className="text-white text-sm font-medium"
          style={styles.textWithShadow}
        >
          {item?.comments_count}
        </Text>
      </View>

      {/* Share */}
      <View className="items-center">
        <TouchableOpacity
          onPress={handleShare}
          className="p-2"
          style={[styles.iconContainer]}
        >
          <Ionicons
            name="paper-plane-outline"
            size={28}
            color="#ffffff"
            style={styles.iconWithShadow}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  engagementStats: {
    zIndex: 20,
  },
  iconContainer: {
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1,
    elevation: 5,
  },
  iconWithShadow: {
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  textWithShadow: {
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
