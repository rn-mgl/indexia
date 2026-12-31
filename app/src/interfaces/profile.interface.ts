import type { ActivityStats } from "@/interfaces/activity.interface";
import type { BaseUser } from "@/interfaces/user.interface";

export interface UserProfile {
  has_password: boolean;
  stats: ActivityStats;
}

export type ProfileMode = "view" | "edit" | "password";

export interface ProfileBannerProps {
  user: BaseUser;
  profile: UserProfile | null;
  error: string;
  onRetry: () => void;
}

export interface ProfileStatsProps {
  stats: ActivityStats | null;
}

export interface ProfileFormProps {
  user: BaseUser;
  onClose: () => void;
}
