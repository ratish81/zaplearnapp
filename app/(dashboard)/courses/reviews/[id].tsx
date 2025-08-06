import GoBack from "@/components/common/layout/go-back";
import CourseReviewCard from "@/components/common/reviews/course-review-card";
import { getCourseReviews } from "@/state/courses/courses.slice";
import { CourseReview } from "@/types/courses";
import { useGlobalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function CourseReviewsScreen() {
  const params = useGlobalSearchParams();

  const { isLoadingCourseReviews, isLoading, error, success, courseReviews } =
    useSelector((state: any) => state.courses);

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(getCourseReviews(params.id));
  }, [dispatch, params.id]);

  return (
    <ScrollView className="flex-1 bg-white dark:bg-black px-4">
      {isLoadingCourseReviews ? (
        <View className="flex-1 h-[80vh] items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <View>
          <GoBack title={"Reviews"} />
          {/* Course Image */}
          <View className="rounded-xl overflow-hidden mb-4 flex-row items-center justify-between gap-4">
            {courseReviews?.map((review: CourseReview, index: number) => (
              <CourseReviewCard key={index} rating={review} />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}
