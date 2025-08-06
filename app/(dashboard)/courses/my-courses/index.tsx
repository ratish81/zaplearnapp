import MyCoursesCard from "@/components/common/courses/my-courses-card";
import GoBack from "@/components/common/layout/go-back";
import { getMyLearningCourses } from "@/state/courses/courses.slice";
import { MyLearningCourse } from "@/types/courses";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function DiscoverScreen() {
  const { isLoadingMyLearningCourses, myLearningCourses } = useSelector(
    (state: any) => state.courses
  );

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(getMyLearningCourses({ page: 1, per_page: 10 }));
  }, []);

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-4">
        <GoBack title="My Courses" />
      </View>

      {isLoadingMyLearningCourses ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : myLearningCourses.length === 0 ? (
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-gray-500 text-center text-lg">
            No courses found
          </Text>
        </View>
      ) : (
        <ScrollView className="px-4 w-full flex-1">
          <View className="flex-row flex-wrap -mx-1">
            {myLearningCourses.map((item: MyLearningCourse) => (
              <View className="w-1/3 px-1 mb-4" key={item.course_id}>
                <MyCoursesCard
                  onPress={() =>
                    router.replace(`/courses/details/${item.course_id}`)
                  }
                  item={item}
                  width="100%"
                />
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
