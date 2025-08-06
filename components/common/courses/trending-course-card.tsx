import { TrendingCourse } from "@/types/courses";
import { router } from "expo-router";
import React from "react";
import { Image, TouchableOpacity } from "react-native";

export const TrendingCourseCard = ({ item }: { item: TrendingCourse }) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={() => router.push(`/courses/details/${item.id}`)}
    key={item.id}
    className="rounded-[10px] overflow-hidden w-[210px] h-[110px]  mr-[14px]"
  >
    <Image source={{ uri: item.thumbnail }} className="w-full h-full" />
  </TouchableOpacity>
);
