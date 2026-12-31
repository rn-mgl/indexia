import type { BaseUser } from "@/interfaces/user.interface";

export interface UserContextValue {
  user: BaseUser | null;
  updateUser: (user: BaseUser) => void;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
  adjustCredits: (delta: number) => void;
  animateCreditsTo: (target: number) => void;
  displayedCredits: number;
}
