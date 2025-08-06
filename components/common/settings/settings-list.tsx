import { SettingsListProps } from "@/types/settings";
import React from "react";
import { useColorScheme, View } from "react-native";
import { SettingsListItem } from "./settings-item";

export const SettingsList: React.FC<SettingsListProps> = ({ items }) => {
  const theme = useColorScheme();

  return (
    <View>
      {items.map((item, index) => (
        <View key={item.id}>
          <SettingsListItem item={item} theme={theme} />
        </View>
      ))}
    </View>
  );
};
