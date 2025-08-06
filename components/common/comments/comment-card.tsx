import { LessonComment } from "@/types/lessons";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, View } from "react-native";

export default function CommentCard({
  comment,
  handleLike,
}: {
  comment: LessonComment;
  handleLike: () => void;
}) {
  const [isLiked, setIsLiked] = React.useState<boolean>(false);

  const handleLikeOrUnlikeComment = () => {
    setIsLiked(!isLiked);
    handleLike();
  };
  return (
    <View>
      <View className=" my-4 flex flex-row items-center gap-4">
        <Image
          source={{ uri: comment.author_avatar }}
          className="w-12 h-12 rounded-full"
        />
        <Text className="font-bold dark:text-white">{comment.author_name}</Text>
      </View>
      <Text className="text-gray-800 dark:text-gray-200">
        {comment.content}
      </Text>

      <View className="flex flex-row items-center my-4">
        <Ionicons
          onPress={handleLikeOrUnlikeComment}
          name={comment?.is_liked ? "heart" : "heart-outline"}
          size={24}
          color={comment?.is_liked ? "red" : "gray"}
        />
        <Text className="text-gray-600 ml-2 dark:text-gray-400">
          {Number(comment.likes)}
        </Text>
        <Text className="text-gray-600 ml-8 dark:text-gray-400">
          {comment.time_ago}
        </Text>
      </View>
    </View>
  );
}
