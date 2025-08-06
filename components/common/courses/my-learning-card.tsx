import { MyLearningCourse } from "@/types/courses";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import * as Progress from "react-native-progress";

const MyLearningCard: React.FC<MyLearningCourse> = ({
  course_id,
  title,
  excerpt,
  thumbnail,
  progress,
}) => {
  return (
    <TouchableOpacity
      className="bg-gray-100 dark:bg-dark rounded-xl my-2 shadow-sm"
      onPress={() => router.push(`/courses/details/${course_id}`)}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center p-4">
        <Image
          source={{ uri: thumbnail }}
          className="w-[68px] h-[68px] rounded-lg mr-3"
          defaultSource={require("../../../assets/images/bootsplash/logo.png")}
        />

        <View className="flex-1">
          <Text className="text-sm font-bold text-gray-900 dark:text-white mb-1">
            {title}
          </Text>
          <Text className="text-xs text-gray-500 dark:text-gray-400">
            {excerpt}
          </Text>
          <Progress.Bar
            progress={progress / 100}
            width={null}
            height={5}
            color="#007AFF"
            unfilledColor="#dedede"
            borderRadius={10}
            borderWidth={0}
            className="mt-4"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MyLearningCard;
