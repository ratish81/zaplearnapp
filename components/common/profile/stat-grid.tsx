import { StatCard } from "@/components/common/profile/stats-card";
import { StatsGridProps } from "@/types/profile";
import React from "react";
import { View } from "react-native";

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  return (
    <View>
      <View className="flex-row justify-between">
        <StatCard stat={stats[0]} />
        <StatCard stat={stats[1]} />
      </View>
      <View className="flex-row justify-between">
        <StatCard stat={stats[2]} />
        <StatCard stat={stats[3]} />
      </View>
    </View>
  );
};
