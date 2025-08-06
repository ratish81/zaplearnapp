export interface User {
  id: string;
  name: string;
  bio: string;
  profileImage?: string;
}

export interface StatItem {
  id: string;
  title: string;
  value: number;
  icon: string;
  backgroundColor: string;
  onPress?: () => void;
}

export interface HeaderProps {
  onSettingsPress: () => void;
}

export interface ProfileSectionProps {
  user: User;
  onEditPress: () => void;
  onChangeProfilePicture: () => void;
}

export interface StatCardProps {
  stat: StatItem;
}

export interface StatsGridProps {
  stats: StatItem[];
}
