import { setSelectedTab } from "@/state/navigator/navigator";
import { HomeLessonVideo } from "@/types/lessons";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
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
import VideoIconControls from "./video-icon-controls";

const { width: screenWidth } = Dimensions.get("window");

// Memoized components to prevent unnecessary re-renders
const PlayButton = memo(
  ({ onPress, visible }: { onPress: () => void; visible: boolean }) => {
    if (!visible) return null;

    return (
      <View
        className="absolute top-1/2 left-1/2 -ml-8 -mt-8"
        style={styles.playButtonContainer}
      >
        <View style={styles.playButtonBackground}>
          <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            className="w-16 h-16 items-center justify-center"
          >
            <Ionicons name="play" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

const ProgressBar = memo(
  ({
    progressPercentage,
    isDragging,
    onProgressBarPress,
    progressGesture,
  }: {
    progressPercentage: number;
    isDragging: boolean;
    onProgressBarPress: (event: any) => void;
    progressGesture: any;
  }) => (
    <View style={styles.progressBarContainer}>
      <GestureDetector gesture={progressGesture}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={onProgressBarPress}
          style={styles.progressBarTouchable}
        >
          <View style={styles.progressBarBackground} />
          <View
            style={[
              styles.progressBarFill,
              { width: `${progressPercentage}%` },
            ]}
          />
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
  )
);

const UserProfile = memo(
  ({
    item,
    onPreviewCourse,
  }: {
    item: HomeLessonVideo;
    onPreviewCourse: () => void;
  }) => (
    <View className="absolute bottom-10 left-0 right-0 px-4">
      <View className="flex-row items-center">
        <Image
          source={{ uri: item?.author_avatar }}
          className="w-12 h-12 rounded-full"
          style={styles.avatarImage}
        />
        <View className="ml-3 flex-1 pr-10">
          <Text className="text-white whitespace-nowrap text-lg font-semibold shadow-black shadow-opacity-5">
            {item?.author_name}
          </Text>
          <Text className="text-white/80 whitespace-wrap text-sm shadow-black shadow-opacity-5">
            {item?.author_bio && item?.author_bio.slice(0, 70) + "..."}
          </Text>
        </View>
      </View>

      <View className="mt-3">
        <Text className="text-white text-[12px] font-medium leading-relaxed">
          {item?.title}
        </Text>
      </View>

      <Pressable onPress={onPreviewCourse} className="mt-4">
        <Text className="text-white text-[12px] font-medium">
          Preview this course
        </Text>
      </Pressable>
    </View>
  )
);

export default memo(function VideoPlayer({
  item,
  onShowComments,
  onLikeOrUnlikeLesson,
  isBottomSheetVisible,
  isFirstVideo = false,
}: {
  item: HomeLessonVideo;
  onShowComments: () => void;
  onLikeOrUnlikeLesson: () => void;
  isBottomSheetVisible: boolean;
  isFirstVideo?: boolean;
}) {
  const videoUrl = item?.video;
  const dispatch = useDispatch();

  // Use refs to prevent unnecessary re-renders
  const playerRef = useRef(
    useVideoPlayer(videoUrl, (player) => {
      player.loop = true;
    })
  );
  const player = playerRef.current;

  // Refs for state that doesn't need to trigger re-renders
  // @ts-ignore
  const timeoutRef = useRef<NodeJS.Timeout>();
  const hasInitialized = useRef(false);
  const lastVisibilityState = useRef(item?.isVisible);

  // State management - minimize state updates
  const [playerState, setPlayerState] = useState({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    showPlayButton: false,
  });
  const [isLiked, setIsLiked] = useState(item?.is_liked || false);
  const [isDragging, setIsDragging] = useState(false);

  // Sync isLiked state only when it actually changes
  useEffect(() => {
    if (item?.is_liked !== isLiked) {
      setIsLiked(item?.is_liked || false);
    }
  }, [item?.is_liked]);

  // Optimized player event listeners - batch state updates
  useEffect(() => {
    let isMounted = true;

    const playingSubscription = player.addListener("playingChange", (event) => {
      if (!isMounted) return;

      setPlayerState((prev) => ({
        ...prev,
        isPlaying: event.isPlaying,
        showPlayButton: !event.isPlaying,
      }));
    });

    const timeSubscription = player.addListener("timeUpdate", (event: any) => {
      if (!isMounted || isDragging) return;

      const newTime = event.currentTime || 0;
      const newDuration = event.duration || playerState.duration;

      // Only update if values actually changed
      if (
        newTime !== playerState.currentTime ||
        (newDuration > 0 && newDuration !== playerState.duration)
      ) {
        setPlayerState((prev) => ({
          ...prev,
          currentTime: newTime,
          duration: newDuration > 0 ? newDuration : prev.duration,
        }));
      }
    });

    const statusSubscription = player.addListener("statusChange", (event) => {
      if (!isMounted) return;

      console.log(`Video ${item?.id} status:`, event.status);

      if (event.status === "readyToPlay") {
        if (player.duration && player.duration !== playerState.duration) {
          setPlayerState((prev) => ({
            ...prev,
            duration: player.duration || 0,
          }));
        }

        // Auto-play logic with better first video handling
        const shouldAutoPlay = item?.isVisible && !isBottomSheetVisible;

        if (shouldAutoPlay && !hasInitialized.current) {
          hasInitialized.current = true;

          // Clear any existing timeout to prevent echoes
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }

          // Immediate play for first video, short delay for others
          if (isFirstVideo) {
            // Immediate play for first video
            player.play();
          } else {
            timeoutRef.current = setTimeout(() => {
              if (isMounted && item?.isVisible && !isBottomSheetVisible) {
                player.play();
              }
            }, 100);
          }
        }
      }
    });

    return () => {
      isMounted = false;
      playingSubscription.remove();
      timeSubscription.remove();
      statusSubscription.remove();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [player, isDragging, item?.id, item?.isVisible, isBottomSheetVisible]);

  // Optimized visibility handling - prevent echoes
  useEffect(() => {
    // Only act if visibility actually changed
    if (lastVisibilityState.current === item?.isVisible) return;
    lastVisibilityState.current = item?.isVisible;

    // Clear any pending operations to prevent echoes
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const handleVisibilityChange = async () => {
      try {
        if (item?.isVisible && !isBottomSheetVisible) {
          await player.play();
        } else {
          player.pause();
          if (!item?.isVisible) {
            hasInitialized.current = false; // Reset for next time this video becomes visible
          }
        }
      } catch (error) {
        console.error(`Error controlling video ${item?.id}:`, error);
      }
    };

    // Immediate execution for visibility changes
    handleVisibilityChange();
  }, [item?.isVisible, isBottomSheetVisible, player, item?.id]);

  // Additional effect to handle initial load for first video
  useEffect(() => {
    if (
      isFirstVideo &&
      item?.isVisible &&
      !hasInitialized.current &&
      !isBottomSheetVisible
    ) {
      // Small delay to ensure video is fully loaded
      const initTimer = setTimeout(() => {
        if (item?.isVisible && !hasInitialized.current) {
          hasInitialized.current = true;
          player.play();
        }
      }, 200);

      return () => clearTimeout(initTimer);
    }
  }, [isFirstVideo, item?.isVisible, isBottomSheetVisible, player]);

  // Memoized callback functions
  const handlePlayPause = useCallback(() => {
    try {
      if (playerState.isPlaying) {
        player.pause();
      } else {
        player.play();
      }
    } catch (error) {
      console.error("Error in handlePlayPause:", error);
    }
  }, [playerState.isPlaying, player]);

  const handleVideoTap = useCallback(() => {
    if (playerState.isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  }, [playerState.isPlaying, player]);

  const handleLike = useCallback(() => {
    onLikeOrUnlikeLesson();
    setIsLiked(!isLiked);
  }, [onLikeOrUnlikeLesson, isLiked]);

  const handlePreviewCourse = useCallback(() => {
    player.pause();
    router.push(`/courses/details/${item?.course_id}`);
    setTimeout(() => {
      dispatch(setSelectedTab("discover"));
    }, 100);
  }, [player, item?.course_id, dispatch]);

  // Gesture handlers
  const onDragStart = useCallback(() => setIsDragging(true), []);

  const onDragUpdate = useCallback((newTime: number) => {
    setPlayerState((prev) => ({ ...prev, currentTime: newTime }));
  }, []);

  const onDragEnd = useCallback(
    (newTime: number) => {
      player.currentTime = newTime;
      setPlayerState((prev) => ({ ...prev, currentTime: newTime }));
      setIsDragging(false);
    },
    [player]
  );

  // Memoized progress gesture
  const progressGesture = React.useMemo(
    () =>
      Gesture.Pan()
        .onBegin(() => runOnJS(onDragStart)())
        .onUpdate((event) => {
          const progress = Math.max(0, Math.min(1, event.x / screenWidth));
          const newTime = progress * playerState.duration;
          runOnJS(onDragUpdate)(newTime);
        })
        .onEnd((event) => {
          const progress = Math.max(0, Math.min(1, event.x / screenWidth));
          const newTime = progress * playerState.duration;
          runOnJS(onDragEnd)(newTime);
        }),
    [playerState.duration, onDragStart, onDragUpdate, onDragEnd]
  );

  const handleProgressBarPress = useCallback(
    (event: any) => {
      const { locationX } = event.nativeEvent;
      const progress = locationX / screenWidth;
      const newTime = progress * playerState.duration;

      player.currentTime = newTime;
      setPlayerState((prev) => ({ ...prev, currentTime: newTime }));
    },
    [playerState.duration, player]
  );

  // Calculate progress percentage
  const progressPercentage =
    playerState.duration > 0
      ? (playerState.currentTime / playerState.duration) * 100
      : 0;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <GestureHandlerRootView>
      <View className="flex-1 bg-white dark:bg-black">
        <VideoView
          style={styles.videoView}
          player={player}
          allowsFullscreen={false}
          allowsPictureInPicture={false}
          nativeControls={false}
          showsTimecodes={false}
          contentFit="cover"
        />

        {/* Overlay Content */}
        <View className="absolute inset-0" style={styles.overlayContainer}>
          {/* Invisible touchable area for video tap */}
          <TouchableOpacity
            style={styles.videoTouchArea}
            onPress={handleVideoTap}
            activeOpacity={1}
          />

          {/* Top Gradient */}
          <LinearGradient
            colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.3)", "transparent"]}
            style={styles.topGradient}
          />

          {/* Play Button */}
          <PlayButton
            onPress={handlePlayPause}
            visible={playerState.showPlayButton}
          />

          {/* Engagement Stats */}
          <VideoIconControls
            item={item}
            onShowComments={onShowComments}
            onLikeOrUnlikeLesson={handleLike}
          />

          {/* Bottom Content */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.4)", "rgba(0,0,0,0.8)"]}
            style={styles.bottomGradient}
          >
            <UserProfile item={item} onPreviewCourse={handlePreviewCourse} />
          </LinearGradient>
        </View>

        {/* Progress Bar */}
        <ProgressBar
          progressPercentage={progressPercentage}
          isDragging={isDragging}
          onProgressBarPress={handleProgressBarPress}
          progressGesture={progressGesture}
        />
      </View>
    </GestureHandlerRootView>
  );
});

const styles = StyleSheet.create({
  videoView: {
    width: "100%",
    height: "100%",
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
    zIndex: 5,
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
    zIndex: 20,
  },
  playButtonBackground: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
    }),
  },
  avatarImage: {},
  progressBarContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 6,
    zIndex: 30,
  },
  progressBarTouchable: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
  },
  progressBarBackground: {
    position: "absolute",
    width: "100%",
    height: 4,
  },
  progressBarFill: {
    height: 4,
    backgroundColor: "#007AFF",
  },
  progressThumb: {
    position: "absolute",
    width: 4,
    height: 4,
    backgroundColor: "#007AFF",
    borderRadius: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
});
