import { markLessonAsWatched } from "@/state/lessons/lesson.slice";
import { CourseLesson } from "@/types/lessons";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import GoBack from "../../layout/go-back";
import VideoIconControls from "./video-icon-controls";

const { width: screenWidth } = Dimensions.get("window");

export default function LessonVideoPlayer({
  item,
  onVideoEnd,
  onShowComments,
  onLikeOrUnlikeLesson,
  showLessonQuizModal,
  isQuizVisible,
  isCourseCompletedModalVisible,
}: {
  item: CourseLesson;
  onShowComments: () => void;
  onLikeOrUnlikeLesson: () => void;
  onVideoEnd?: () => void;
  onVideoStart?: () => void;
  showLessonQuizModal?: () => void;
  isQuizVisible: boolean;
  isCourseCompletedModalVisible: boolean;
}) {
  const videoUrl = item?.video;

  const dispatch = useDispatch();

  const currentTimeRef = useRef(0);

  const player = useVideoPlayer(videoUrl, (player) => {
    player.loop = true;
  });

  // Track player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [isLessonCompleted, setIsLessonCompleted] = useState(false);

  // Update local state when player state changes
  useEffect(() => {
    const playingSubscription = player.addListener("playingChange", (event) => {
      setIsPlaying(event.isPlaying);
      // Show play button only when video is paused
      setShowPlayButton(!event.isPlaying);
    });

    const timeSubscription = player.addListener("timeUpdate", (event: any) => {
      if (!isDragging) {
        currentTimeRef.current = event.currentTime || 0;
        setCurrentTime(event.currentTime || 0);
        if (event.duration && duration === 0) {
          setDuration(event.duration);
        }
      }
    });

    const statusSubscription = player.addListener("statusChange", (event) => {
      if (event.status === "readyToPlay" && player.duration) {
        setDuration(player.duration);
      }
    });

    // Polling for current time as backup (key addition from working component)
    const timeInterval = setInterval(() => {
      if (!isDragging && player.currentTime !== undefined) {
        setCurrentTime(player.currentTime);
        if (player.duration !== undefined && duration === 0) {
          setDuration(player.duration);
        }
      }
    }, 100);

    return () => {
      playingSubscription.remove();
      timeSubscription.remove();
      statusSubscription.remove();
      clearInterval(timeInterval);
    };
  }, [player, isDragging, duration]);

  // Play video when component is visible in FlatList
  useEffect(() => {
    const timer = setTimeout(() => {
      if (item?.isVisible && !isQuizVisible) {
        player.play();
      } else {
        player.pause();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [item?.isVisible, player, isQuizVisible]);

  useEffect(() => {
    if (isLessonCompleted || isCourseCompletedModalVisible) {
      player.pause();
    }
  }, [isLessonCompleted, player, isCourseCompletedModalVisible]);

  // Handle play/pause
  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  }, [isPlaying, player]);

  // Handle tap on video area (like Instagram Reels)
  const handleVideoTap = useCallback(() => {
    if (isPlaying) {
      player.pause();
      // Show play button temporarily when user taps to pause
      setShowPlayButton(true);
    } else {
      player.play();
    }
  }, [isPlaying, player]);

  const videoRef = useRef(null);

  // Mark lesson as watched when video ends
  useEffect(() => {
    // Add a listener specifically for when video reaches the end
    const playbackEndSubscription = player.addListener("playToEnd", () => {
      onVideoEnd?.();
      setIsLessonCompleted(true);
      if (!item.watched) {
        // @ts-ignore
        dispatch(markLessonAsWatched(item.id.toString()));
      }
      if (item.quiz_questions.length > 0) {
        showLessonQuizModal?.();
      }
    });

    return () => {
      playbackEndSubscription.remove();
    };
  }, [
    player,
    item.quiz_questions,
    item.id,
    item.watched,
    onVideoEnd,
    showLessonQuizModal,
    dispatch,
  ]);

  // Toggle like
  const handleLike = useCallback(() => {
    onLikeOrUnlikeLesson();
    setIsLiked(!isLiked);
  }, [onLikeOrUnlikeLesson, isLiked]);

  // Create JS functions for gesture handlers
  const onDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const onDragUpdate = useCallback((newTime: number) => {
    setCurrentTime(newTime);
  }, []);

  const onDragEnd = useCallback(
    (newTime: number) => {
      player.currentTime = newTime;
      setCurrentTime(newTime);
      setIsDragging(false);
    },
    [player]
  );

  // Progress bar gesture handling
  const progressGesture = Gesture.Pan()
    .onBegin(() => {
      runOnJS(onDragStart)();
    })
    .onUpdate((event) => {
      const progress = Math.max(0, Math.min(1, event.x / screenWidth));
      const newTime = progress * duration;
      runOnJS(onDragUpdate)(newTime);
    })
    .onEnd((event) => {
      const progress = Math.max(0, Math.min(1, event.x / screenWidth));
      const newTime = progress * duration;
      runOnJS(onDragEnd)(newTime);
    });

  // Handle tap on progress bar
  const handleProgressBarPress = (event: any) => {
    const { locationX } = event.nativeEvent;
    const progress = locationX / screenWidth;
    const newTime = progress * duration;

    player.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <GestureHandlerRootView
      style={{ flex: 1 }}
      className={Platform.OS === "ios" ? "mb-[64px]" : ""}
    >
      <View
        className={`relative w-full bg-white  dark:bg-black overflow-hidden`}
        style={styles.videoContainer}
      >
        <VideoView
          ref={videoRef}
          style={{ width: "100%", height: "100%" }}
          player={player}
          allowsFullscreen
          allowsPictureInPicture
          nativeControls={false}
          showsTimecodes={false}
          // onPlaybackStatusUpdate={handlePlaybackStatus}
        />

        {/* Overlay Content */}
        <View className="absolute inset-0" style={styles.overlayContainer}>
          <TouchableOpacity
            style={styles.videoTouchArea}
            onPress={handleVideoTap}
            activeOpacity={1}
          />

          <LinearGradient
            colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.3)", "transparent"]}
            style={styles.topGradient}
          >
            <View className="mt-6 px-6">
              <GoBack title={item?.title} />
            </View>
          </LinearGradient>

          {/* Play Button - Only visible when paused */}
          {showPlayButton && (
            <View
              className="absolute top-1/2 left-1/2 -ml-8 -mt-8"
              style={styles.playButtonContainer}
            >
              <TouchableOpacity
                onPress={handlePlayPause}
                className="w-16 h-16 bg-black/50 rounded-full items-center justify-center"
                style={styles.playButton}
              >
                <Ionicons name="play" size={28} color="white" />
              </TouchableOpacity>
            </View>
          )}

          <VideoIconControls
            item={item}
            onShowComments={onShowComments}
            onLikeOrUnlikeLesson={handleLike}
          />

          {/* Bottom Gradient with User Profile */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.4)", "rgba(0,0,0,0.8)"]}
            style={styles.bottomGradient}
          >
            <View className="absolute bottom-16 left-0 right-0 px-4">
              <View className="flex-row items-center">
                <Image
                  source={{
                    uri: item?.author_avatar,
                  }}
                  className="w-12 h-12 rounded-full"
                />
                <View className="ml-3 flex-1">
                  <Text className="text-white text-lg font-semibold">
                    {item?.author_name}
                  </Text>
                  <Text className="text-white/80 text-sm">
                    {item?.author_bio && item?.author_bio.slice(0, 70) + "..."}
                  </Text>
                </View>
              </View>

              {/* Tagline */}
              <View className="mt-3">
                <Text className="text-white text-[12px] font-medium leading-relaxed">
                  {item?.title}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Progress Bar - Outside gradient to avoid conflicts */}
        <View style={styles.progressBarContainer}>
          <GestureDetector gesture={progressGesture}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={handleProgressBarPress}
            >
              {/* Progress background */}
              <View style={styles.progressBarBackground} />

              {/* Progress fill */}
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${progressPercentage}%` },
                ]}
              />

              {/* Draggable thumb */}
              <View
                style={[
                  styles.progressThumb,
                  {
                    left: `${progressPercentage}%`,
                    opacity: isDragging ? 1 : 0.8,
                    transform: [{ scale: isDragging ? 1.2 : 1 }],
                  },
                ]}
              />
            </TouchableOpacity>
          </GestureDetector>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  videoContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
  overlayContainer: {
    flex: 1,
  },
  videoTouchArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 5, // Lower than other controls but above video
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 10,
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
    zIndex: 10,
  },
  playButtonContainer: {
    zIndex: 20, // Higher than video touch area
  },
  playButton: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  engagementStats: {
    zIndex: 20,
  },
  progressBarContainer: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 29 : 12,
    left: 0,
    right: 0,
    height: 6,
    zIndex: 30,
    // backgroundColor: "rgba(0,255,0,0.1)",
  },
  progressBarBackground: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    // backgroundColor: "rgba(255,255,255,0.3)",
  },
  progressBarFill: {
    position: "absolute",
    height: 6,
    borderRadius: 3,
    backgroundColor: "#007AFF",
  },
  progressThumb: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: "#007AFF",
    marginLeft: -3,
    top: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
});
