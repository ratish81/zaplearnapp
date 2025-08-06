import RoundBtn from "@/components/common/buttons/round-btn";
import CourseStatistics from "@/components/common/courses/course-stats-card";
import CourseVideoPlayer from "@/components/common/courses/course-video-player";
import GoBack from "@/components/common/layout/go-back";
import RatingModal from "@/components/common/reviews/create-review-modal";
import { isUserLoggedIn } from "@/state/auth/auth.slice";
import {
  createCourseReview,
  enrollCourse,
  getCourseDetails,
  getMyLearningCourses,
  reset,
} from "@/state/courses/courses.slice";
import { setSelectedTab } from "@/state/navigator/navigator";
import { CourseDetails } from "@/types/courses";
import { router, useGlobalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "toastify-react-native";

export default function Details() {
  const params = useGlobalSearchParams();

  const [modalVisible, setModalVisible] = useState(false);
  const [isRouteLoading, setIsRouteLoading] = useState(false);

  const handleRatingSubmit = (rating: number, feedback: string) => {
    // @ts-ignore
    dispatch(createCourseReview({ rating, feedback, courseId: params.id }));
  };

  const {
    isLoadingCourseDetails,
    isLoading,
    error,
    success,
    courseDetails,
    isLoadingCreateCourseReview,
    isCreateCourseReviewSuccess,
  } = useSelector((state: any) => state.courses);

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(isUserLoggedIn());
    // @ts-ignore
    dispatch(getCourseDetails(params.id));
  }, [dispatch, params.id]);

  useEffect(() => {
    if (success) {
      // @ts-ignore
      dispatch(getMyLearningCourses({ page: 1, per_page: 6 }));

      Toast.show({
        type: "success",
        text2: "Enrolled successfully",
        position: "bottom",
      });
    }

    if (isCreateCourseReviewSuccess) {
      Toast.show({
        type: "success",
        text2: "Thanks for your review",
        position: "bottom",
      });
    }

    // if (error) {
    //   Toast.show({
    //     type: "error",
    //     text2: error,
    //     position: "bottom",
    //   });
    // }

    dispatch(reset());
  }, [success, error, isCreateCourseReviewSuccess, dispatch]);

  const course: CourseDetails = courseDetails;

  const handleEnrollCourse = () => {
    // @ts-ignore
    dispatch(enrollCourse(params.id));
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white dark:bg-black px-4"
    >
      {isLoadingCourseDetails ? (
        <View className="flex-1 h-[80vh] items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <View>
          <GoBack
            title={course?.course_name}
            onPress={() => {
              setIsRouteLoading(true);
              dispatch(setSelectedTab("discover"));
              router.push("/(dashboard)");
            }}
          />
          {/* Course Image */}
          <View className="rounded-xl overflow-hidden mb-4 flex-row items-center justify-between gap-4">
            <Image
              source={{
                uri: course?.course_thumbnail,
              }}
              className="w-1/2 h-[80px] rounded-md"
            />
            <View className="w-[40%]">
              {isLoading ? (
                <ActivityIndicator size="large" color="#007AFF" />
              ) : (
                <RoundBtn
                  name={course?.enrolled ? "Resume" : "Enroll Now"}
                  onPress={
                    course?.enrolled
                      ? () => {
                          setIsRouteLoading(true);
                          router.push(`/courses/lessons/${params.id}`);
                        }
                      : handleEnrollCourse
                  }
                  isLoading={false}
                  bgColor={"bg-blue-500"}
                  // bgColor={course?.enrolled ? "bg-gray-400" : "bg-blue-500"}
                  // isDisabled={course?.enrolled}
                  padding="p-2"
                />
              )}
            </View>
          </View>

          {/* Video Player */}
          {course?.course_video && course?.course_video.includes("player") && (
            <View className="mb-4">
              <View className="relative rounded-xl overflow-hidden w-full h-[200px] bg-transparent">
                <CourseVideoPlayer
                  isRouteLoading={isRouteLoading}
                  item={course.course_video}
                />
              </View>
            </View>
          )}

          {/* User Profile */}
          <View className="flex-row items-start w-[90%]">
            <Image
              source={{
                uri: course?.author?.avatar,
              }}
              className="w-12 h-12 rounded-full"
            />
            <View className="ml-3 pr-6 flex-col">
              <Text className="text-black dark:text-white text-lg font-semibold">
                {course?.author?.name}
              </Text>
              <Text className="text-gray-500 dark:text-gray-400 text-sm opacity-80 pr-4">
                {course?.author?.bio}
              </Text>
            </View>
          </View>

          {/* Course Statistics */}
          <CourseStatistics
            rating={Number(course?.rating)}
            totalRatings={Number(course?.reviews_count)}
            estimatedHours={course?.estimated_time}
            totalLearners={Number(course?.learners)}
            courseId={params.id as string}
          />
          {course?.enrolled && (
            <View className="flex-row items-center justify-end my-4">
              <RoundBtn
                name="Rate this course"
                onPress={() => setModalVisible(true)}
                isLoading={false}
                bgColor="bg-blue-500"
                padding="p-2"
              />
            </View>
          )}
          <Text className="text-lg font-semibold text-black dark:text-white mb-4">
            What you will learn?
          </Text>

          <View className="w-full rounded-lg bg-gray-200 dark:bg-gray-800 p-4">
            <Text className="dark:text-white">{course.course_content}</Text>
          </View>
        </View>
      )}

      <RatingModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmitRating={handleRatingSubmit}
        isLoading={isLoadingCreateCourseReview}
        isCreateCourseReviewSuccess={isCreateCourseReviewSuccess}
      />
    </ScrollView>
  );
}
