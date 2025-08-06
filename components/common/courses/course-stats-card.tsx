import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, useColorScheme, View } from "react-native";

interface CourseStatisticsProps {
  rating?: number;
  totalRatings?: number;
  estimatedHours?: string;
  totalLearners?: number;
  courseId?: string;
}

export default function CourseStatistics({
  rating = 4.5,
  totalRatings = 45166,
  estimatedHours = "5",
  totalLearners = 256540,
  courseId,
}: CourseStatisticsProps) {
  const theme = useColorScheme();
  // Format numbers with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Generate stars based on rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Ionicons key={i} name="star" size={12} color="#f59e0b" />);
      } else {
        stars.push(
          <Ionicons key={i} name="star-outline" size={12} color="#d1d5db" />
        );
      }
    }
    return stars;
  };

  return (
    <View className="w-full max-w-4xl mx-auto my-4">
      <View className="flex-row justify-between items-center">
        {/* Rating Section */}
        <TouchableOpacity
          onPress={() => router.replace(`/courses/reviews/${courseId}`)}
          className="flex-1 items-center"
        >
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            {rating}
          </Text>
          <View className="flex-row gap-1 mb-2">{renderStars()}</View>
          <Text className="text-blue-500 dark:text-red font-medium text-[12px]">
            {formatNumber(totalRatings)} Ratings
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View
          style={{
            width: 1,
            height: 40,
            backgroundColor: "#e5e7eb",
            marginHorizontal: 16,
          }}
        />

        {/* Estimated Time Section */}
        <View style={{ flex: 1, alignItems: "center" }}>
          <View style={{ marginBottom: 8 }}>
            <Ionicons
              name="time-outline"
              size={20}
              color={theme === "dark" ? "white" : "black"}
            />
          </View>
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            {estimatedHours ?? "N/A"} Hours
          </Text>
          <Text className="text-blue-500 dark:text-red font-medium text-xs">
            Estimated Time
          </Text>
        </View>

        {/* Divider */}
        <View
          style={{
            width: 1,
            height: 40,
            backgroundColor: "#e5e7eb",
            marginHorizontal: 16,
          }}
        />

        {/* Learners Section */}
        <View style={{ flex: 1, alignItems: "center" }}>
          <View style={{ marginBottom: 8 }}>
            <Ionicons
              name="people-outline"
              size={20}
              color={theme === "dark" ? "white" : "black"}
            />
          </View>
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            {formatNumber(totalLearners)}
          </Text>
          <Text className="text-blue-500 dark:text-red font-medium text-[12px]">
            Learners
          </Text>
        </View>
      </View>
    </View>
  );
}
//
