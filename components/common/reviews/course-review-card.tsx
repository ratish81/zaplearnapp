import { CourseReview } from "@/types/courses";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, View } from "react-native";

export default function CourseReviewCard({ rating }: { rating: CourseReview }) {
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(Number(rating.rating));

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Ionicons key={i} name="star" size={14} color="#f59e0b" />);
      } else {
        stars.push(<Ionicons key={i} name="star" size={14} color="#d1d5db" />);
      }
    }
    return stars;
  };

  return (
    <View>
      <View className=" my-4 flex flex-row justify-between items-center w-full gap-4">
        <View className="flex-row items-center gap-4">
          <Image
            source={{ uri: rating.author_avatar }}
            className="w-10 h-10 rounded-full"
          />
          <Text className="font-bold dark:text-white">
            {rating.author_name}
          </Text>
        </View>
        <View className="flex-row gap-1 justify-end items-center">
          {renderStars()}
          <Text className="text-black font-bold dark:text-white ml-2">
            {rating.rating}
          </Text>
        </View>
      </View>
      <Text className="text-gray-800 dark:text-gray-200">
        {rating.feedback}
      </Text>
    </View>
  );
}
