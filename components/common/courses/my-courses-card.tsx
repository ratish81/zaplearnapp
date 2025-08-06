import { MyLearningCourse } from "@/types/courses";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const MyCoursesCard = ({
  item,
  width,
  onPress,
}: {
  item: MyLearningCourse;
  width: number | string;
  onPress?: () => void;
}) => {
  return (
    <Pressable
      onPress={onPress}
      className={`w-[${width}] h-[168px] rounded-xl relative`}
    >
      <Image
        source={{ uri: item.thumbnail }}
        className="w-full h-full object-cover rounded-xl"
      />
      <View className="absolute h-[40px] bottom-0 left-0 right-0 bg-black/40 px-2 py-1.5 rounded-b-xl">
        <Text className="text-white text-xs font-medium leading-3.5">
          {item.title?.length > 20
            ? item.title?.slice(0, 24) + "..."
            : item.title}
        </Text>
      </View>
    </Pressable>
  );
};

export default MyCoursesCard;
