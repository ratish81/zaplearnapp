import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";
import Input from "../inputs/default-input";

export default function AddCommentToALesson({
  onComment,
  isCommenting,
  comment,
  setComment,
}: {
  onComment: (content: string) => void;
  isCommenting: boolean;
  comment: string;
  setComment: (comment: string) => void;
}) {
  return (
    <View
      className="w-full bg-white dark:bg-black border-t border-white dark:border-black dark:border-gray-800 px-4 py-3"
      style={{
        paddingBottom: Platform.OS === "ios" ? 20 : 0,
      }}
    >
      <View className="flex-row items-center gap-2">
        <View className="flex-1">
          <Input
            placeholder="Add comment..."
            value={comment}
            onChangeText={setComment}
            // className="flex-1"
            // multiline
            // maxLength={500}
            // returnKeyType="done"
            // blurOnSubmit={true}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            if (comment.trim() !== "") {
              onComment(comment);
            }
          }}
          className="bg-primary p-3 rounded-full h-12 w-12 items-center mb-4 justify-center self-end "
          disabled={isCommenting || !comment.trim()}
        >
          {isCommenting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Ionicons
              name="paper-plane-outline"
              size={20}
              color="white"
              style={{
                opacity: comment.trim() ? 1 : 0.5,
              }}
            />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
