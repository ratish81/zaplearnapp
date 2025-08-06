import { ColorSchemeName } from "react-native";

export interface SettingsItem {
  id: string;
  title: string;
  icon: string;
  type: "navigation" | "toggle" | "action";
  color?: string;
  onPress?: () => void;
  value?: boolean;
  onToggle?: (value: boolean) => void;
}

export interface SettingsHeaderProps {
  onBackPress: () => void;
}

export interface SettingsListItemProps {
  item: SettingsItem;
  theme?: ColorSchemeName;
}

export interface SettingsListProps {
  items: SettingsItem[];
}
