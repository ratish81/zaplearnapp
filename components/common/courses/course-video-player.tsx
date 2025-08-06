import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function CourseVideoPlayer({
  item,
  isRouteLoading,
}: {
  item: string;
  isRouteLoading: boolean;
}) {
  // Initialize the video player with the URL from the item prop or fallback
  const videoUrl = item;

  const player = useVideoPlayer(videoUrl, (player) => {
    player.loop = true;
  });

  // Track player state
  const [isPlaying, setIsPlaying] = useState(false);
  // Update local state when player state changes
  useEffect(() => {
    const subscription = player.addListener("playingChange", (event) => {
      setIsPlaying(event.isPlaying);
    });

    if (isRouteLoading) {
      player.pause();
    }

    return () => {
      subscription.remove();
    };
  }, [player, isRouteLoading]);

  // Handle play/pause
  const handlePlayPause = () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  return (
    <View className="relative rounded-xl my-4 w-full h-[200px] bg-gray-400 dark:bg-black">
      <VideoView
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#dedede",
          borderRadius: 12,
        }}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
        // showsPlaybackControls={false}
        nativeControls={false}
        showsTimecodes={false}
      />

      {/* Overlay Content */}
      <View className="absolute inset-0">
        {/* Play Button */}
        <View className="absolute top-1/2 left-1/2 -ml-8 -mt-8">
          <TouchableOpacity
            onPress={handlePlayPause}
            className="w-16 h-16 bg-neutral-800/70 rounded-full items-center justify-center"
          >
            <Ionicons
              name={isPlaying ? "pause" : "play"}
              size={30}
              color="white"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
