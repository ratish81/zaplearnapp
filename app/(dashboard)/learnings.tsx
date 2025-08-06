import MyLearningCard from "@/components/common/courses/my-learning-card";
import { SearchInput } from "@/components/common/search/search-input";
import { getMyLearningCourses } from "@/state/courses/courses.slice";
import { MyLearningCourse } from "@/types/courses";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useDebounceValue } from "usehooks-ts";

export default function HomeScreen() {
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = React.useState("");

  const { myLearningCourses, isLoadingMyLearningCourses } = useSelector(
    (state: any) => state.courses
  );

  // debounce search query
  const [debouncedValue, setValue] = useDebounceValue(searchQuery, 500);

  React.useEffect(() => {
    // @ts-ignore
    dispatch(
      // @ts-ignore
      getMyLearningCourses({ page: 1, per_page: 100, search: debouncedValue })
    );
  }, [debouncedValue, dispatch]);

  return (
    <View className="flex-1 bg-white dark:bg-black px-4">
      <SearchInput
        value={searchQuery}
        onChangeText={(value) => {
          setSearchQuery(value);
          setValue(value);
        }}
        placeholder="Search courses..."
      />
      {isLoadingMyLearningCourses ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          {myLearningCourses.length === 0 ? (
            <View className="flex-1 h-[80vh] justify-center items-center">
              <Text className="text-gray-500 text-2xl">No Courses Found</Text>
            </View>
          ) : (
            <View className="flex-1 pb-24">
              {myLearningCourses.map((item: MyLearningCourse) => (
                <MyLearningCard key={item.course_id} {...item} />
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
