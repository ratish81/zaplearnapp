import MyCoursesCard from "@/components/common/courses/my-courses-card";
import GoBack from "@/components/common/layout/go-back";
import { getMyAssessments } from "@/state/assignments/assignments.slice";
import { MyLearningCourse } from "@/types/courses";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function MyAssignments() {
  const { myAssessments, isLoadingMyAssessments } = useSelector(
    (state: any) => state.assignments
  );

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(getMyAssessments());
  }, []);

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-4">
        <GoBack title="My Assignments" />
      </View>

      {isLoadingMyAssessments ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : myAssessments.length === 0 ? (
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-gray-500 text-center text-lg">
            No assignments found
          </Text>
        </View>
      ) : (
        <ScrollView className="px-4 w-full flex-1">
          <View className="flex-row flex-wrap -mx-1">
            {myAssessments.map((item: MyLearningCourse) => (
              <View className="w-1/3 px-1 mb-4" key={item.course_id}>
                <MyCoursesCard
                  onPress={() =>
                    router.push(`/courses/lessons/${item.course_id}`)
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
