import MyCoursesCard from "@/components/common/courses/my-courses-card";
import SectionHeader from "@/components/common/courses/section-header";
import { TrendingCourseCard } from "@/components/common/courses/trending-course-card";
import { SearchInput } from "@/components/common/search/search-input";
import { getMyAssessments } from "@/state/assignments/assignments.slice";
import {
  getAllCourses,
  getMyLearningCourses,
  getTrendingCourses,
} from "@/state/courses/courses.slice";
import { Course } from "@/types/courses";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import moment from "moment";
import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  InteractionManager,
  ScrollView,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useDebounceValue } from "usehooks-ts";

// Memoized components to prevent unnecessary re-renders
const LoadingSpinner = memo(({ color = "#007AFF" }: { color?: string }) => (
  <View className="flex-1 items-center justify-center">
    <ActivityIndicator size="large" color={color} />
  </View>
));

const EmptyState = memo(
  ({
    title,
    subtitle,
    icon = "book-outline",
  }: {
    title: string;
    subtitle?: string;
    icon?: string;
  }) => (
    <View className="flex-1 w-full justify-start mt-6 mx-auto items-center">
      <Text className="text-gray-500 text-center text-[16px] mb-4">
        {title}
      </Text>
      {subtitle && (
        <Text className="text-gray-500 dark:text-gray-400">{subtitle}</Text>
      )}
      <Ionicons name={icon as any} size={24} color="gray" />
    </View>
  )
);

// Memoized search result item
const SearchResultItem = memo(
  ({ item, onPress }: { item: Course; onPress: (id: string) => void }) => {
    const handlePress = useCallback(() => {
      onPress(item.id.toString());
    }, [item.id, onPress]);

    return (
      <TouchableOpacity
        className="bg-gray-100 dark:bg-dark rounded-xl shadow-sm flex-row items-center p-2"
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <Image
          source={{ uri: item.featured_image || "item.featured_image" }}
          className="w-[68px] h-[68px] object-cover rounded-xl"
        />
        <View className="max-w-[80%] ml-3">
          <Text className="font-bold dark:text-white overflow-hidden text-ellipsis">
            {item.title.rendered}
          </Text>
          <Text className="text-gray-500 my-2 dark:text-gray-400">
            {item.capacity_message.rendered}
          </Text>
          <Text className="text-gray-500">
            {moment(item.date_created).fromNow()}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
);

// Memoized pagination dots
const PaginationDots = memo(
  ({ data, currentIndex }: { data: any[]; currentIndex: number }) => {
    if (!data || data.length <= 1) return null;

    return (
      <View className="flex-row justify-center items-center mt-4 gap-2">
        {data.map((_, index) => (
          <View
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex
                ? "bg-primary"
                : "bg-gray-400 dark:bg-white"
            }`}
          />
        ))}
      </View>
    );
  }
);

// Memoized trending courses section
const TrendingCoursesSection = memo(
  ({
    isLoading,
    data,
    onScroll,
    currentSlideIndex,
  }: {
    isLoading: boolean;
    data: any[];
    onScroll: (event: any) => void;
    currentSlideIndex: number;
  }) => {
    const renderTrendingItem = useCallback(
      ({ item }: { item: any }) => <TrendingCourseCard item={item} />,
      []
    );

    const keyExtractor = useCallback((item: any) => item.id.toString(), []);

    const listEmptyComponent = useCallback(
      () => (
        <View className="flex-1 w-screen items-center justify-center py-8">
          <Text className="text-gray-500 dark:text-gray-400">
            No trending courses available to show
          </Text>
          <Text className="text-gray-500 dark:text-gray-400">
            Coming soon!!
          </Text>
        </View>
      ),
      []
    );

    return (
      <View>
        <Text className="text-lg font-bold text-black mb-[14px] dark:text-white">
          Trending Courses
        </Text>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <View className="h-[110px] overflow-hidden w-full gap-4">
            <FlatList
              data={data}
              renderItem={renderTrendingItem}
              keyExtractor={keyExtractor}
              horizontal
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              onScroll={onScroll}
              scrollEventThrottle={16}
              ListEmptyComponent={listEmptyComponent}
              removeClippedSubviews={true}
              maxToRenderPerBatch={3}
              windowSize={5}
              initialNumToRender={3}
              getItemLayout={(data, index) => ({
                length: 200, // Approximate width of trending card
                offset: 200 * index,
                index,
              })}
            />
          </View>
        )}
        <PaginationDots data={data} currentIndex={currentSlideIndex} />
      </View>
    );
  }
);

// Memoized courses section
const CoursesSection = memo(
  ({
    title,
    description,
    moreText,
    onPressMore,
    icon,
    isLoading,
    data,
    onItemPress,
    emptyTitle,
    emptySubtitle,
  }: {
    title: string;
    description: string;
    moreText: string;
    onPressMore: () => void;
    icon: any;
    isLoading: boolean;
    data: any[];
    onItemPress: (id: string) => void;
    emptyTitle: string;
    emptySubtitle?: string;
  }) => {
    const renderCourseItem = useCallback(
      ({ item }: { item: any }) => (
        <View className="w-[102px]" key={item.course_id}>
          <MyCoursesCard
            onPress={() => onItemPress(item.course_id.toString())}
            item={item}
            width="100%"
          />
        </View>
      ),
      [onItemPress]
    );

    const keyExtractor = useCallback(
      (item: any) => item.course_id.toString(),
      []
    );

    const listFooterComponent = useCallback(
      () => <View style={{ width: 16 }} />,
      []
    );

    return (
      <View className="h-[220px]">
        <SectionHeader
          title={title}
          description={description}
          more={moreText}
          onPressMore={onPressMore}
          icon={icon}
        />

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <View className="h-[168px] overflow-hidden w-full gap-[12px]">
            {data.length === 0 ? (
              <EmptyState title={emptyTitle} subtitle={emptySubtitle} />
            ) : (
              <FlatList
                data={data}
                renderItem={renderCourseItem}
                keyExtractor={keyExtractor}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
                ListFooterComponent={listFooterComponent}
                removeClippedSubviews={true}
                maxToRenderPerBatch={5}
                windowSize={10}
                initialNumToRender={5}
                getItemLayout={(data, index) => ({
                  length: 110, // Width of course card + gap
                  offset: 110 * index,
                  index,
                })}
              />
            )}
          </View>
        )}
      </View>
    );
  }
);

export default memo(function DiscoverScreen() {
  const {
    trendingCourses,
    isLoadingTrendingCourses,
    isLoadingMyLearningCourses,
    myLearningCourses,
    allCourses,
    isLoadingAllCourses,
  } = useSelector((state: any) => state.courses);

  const { myAssessments, isLoadingMyAssessments } = useSelector(
    (state: any) => state.assignments
  );

  const dispatch = useDispatch();
  const theme = useColorScheme();

  // State management
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedValue, setValue] = useDebounceValue(searchQuery, 300); // Reduced debounce time

  // Refs for optimization
  const isInitialized = useRef(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Memoized theme-dependent icons
  const teacherIcon = useMemo(
    () =>
      theme === "dark"
        ? require("../../assets/images/alerts/teacher.png")
        : require("../../assets/images/alerts/teacher-color.png"),
    [theme]
  );

  const scheduleIcon = useMemo(
    () =>
      theme === "dark"
        ? require("@/assets/images/alerts/schedule.png")
        : require("@/assets/images/alerts/schedule-color.png"),
    [theme]
  );

  // Optimized search effect
  useEffect(() => {
    if (debouncedValue.trim() !== "") {
      dispatch(getAllCourses({ search: debouncedValue }) as any);
    }
  }, [debouncedValue, dispatch]);

  // Optimized initialization effect
  useEffect(() => {
    if (!isInitialized.current) {
      isInitialized.current = true;

      // Use InteractionManager to delay non-critical operations
      const task = InteractionManager.runAfterInteractions(() => {
        // Load my learning courses first (most important)
        dispatch(getMyLearningCourses({ page: 1, per_page: 6 }) as any);

        // Load other data with slight delays to prevent blocking
        setTimeout(() => {
          if (
            !isLoadingMyAssessments &&
            (!myAssessments || myAssessments.length <= 0)
          ) {
            dispatch(getMyAssessments() as any);
          }
        }, 100);

        setTimeout(() => {
          if (
            !isLoadingTrendingCourses &&
            (!trendingCourses || trendingCourses.length <= 0)
          ) {
            dispatch(getTrendingCourses() as any);
          }
        }, 200);
      });

      return () => task.cancel();
    }
  }, [dispatch, isLoadingMyAssessments, myAssessments, isLoadingTrendingCourses, trendingCourses]);

  // Optimized scroll handler with debouncing
  const handleScroll = useCallback(
    (event: any) => {
      const slideWidth = event.nativeEvent.layoutMeasurement.width;
      const currentIndex = Math.round(
        event.nativeEvent.contentOffset.x / slideWidth
      );
      const newIndex = Math.max(
        0,
        Math.min(currentIndex, (trendingCourses?.length || 1) - 1)
      );

      if (newIndex !== currentSlideIndex) {
        setCurrentSlideIndex(newIndex);
      }
    },
    [currentSlideIndex, trendingCourses?.length]
  );

  // Optimized callback handlers
  const handleSearchResultPress = useCallback((id: string) => {
    router.push(`/courses/details/${id}`);
    setSearchQuery("");
  }, []);

  const handleMyCoursesMore = useCallback(() => {
    router.push("/(dashboard)/courses/my-courses");
  }, []);

  const handleAssessmentsMore = useCallback(() => {
    router.push("/(dashboard)/assignments");
  }, []);

  const handleMyCoursePress = useCallback((id: string) => {
    router.push(`/courses/details/${id}`);
  }, []);

  const handleAssessmentPress = useCallback((id: string) => {
    router.push(`/courses/lessons/${id}`);
  }, []);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      setValue(value);
    },
    [setValue]
  );

  // Memoized search results
  const searchResults = useMemo(() => {
    if (!searchQuery || isLoadingAllCourses) return null;

    return allCourses?.map((item: Course) => (
      <SearchResultItem
        key={item.id}
        item={item}
        onPress={handleSearchResultPress}
      />
    ));
  }, [searchQuery, isLoadingAllCourses, allCourses, handleSearchResultPress]);

  // Early return for search results
  if (searchQuery.length > 0) {
    return (
      <ScrollView
        ref={scrollViewRef}
        className="flex-1 bg-white dark:bg-black p-5"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 flex-col gap-5">
          <SearchInput
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholder="Search courses..."
          />

          {isLoadingAllCourses ? (
            <LoadingSpinner />
          ) : (
            <View className="gap-3">{searchResults}</View>
          )}
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      ref={scrollViewRef}
      className="flex-1 bg-white dark:bg-black p-5"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-1 flex-col gap-5">
        {/* Search Bar */}
        <SearchInput
          value={searchQuery}
          onChangeText={handleSearchChange}
          placeholder="Search courses..."
        />

        {/* Trending Courses */}
        <TrendingCoursesSection
          isLoading={isLoadingTrendingCourses}
          data={trendingCourses || []}
          onScroll={handleScroll}
          currentSlideIndex={currentSlideIndex}
        />

        {/* My Courses */}
        <CoursesSection
          title="My Courses"
          description="Courses assigned to me"
          moreText="More"
          onPressMore={handleMyCoursesMore}
          icon={teacherIcon}
          isLoading={isLoadingMyLearningCourses}
          data={myLearningCourses || []}
          onItemPress={handleMyCoursePress}
          emptyTitle="You have no courses enrolled yet"
        />

        {/* My Assessments */}
        <View className="mb-4 mt-2">
          <CoursesSection
            title="My Assessments"
            description="Assessments assigned to me"
            moreText="More"
            onPressMore={handleAssessmentsMore}
            icon={scheduleIcon}
            isLoading={isLoadingMyAssessments}
            data={myAssessments || []}
            onItemPress={handleAssessmentPress}
            emptyTitle="You have no assessments assigned yet"
          />
        </View>
      </View>
    </ScrollView>
  );
});
