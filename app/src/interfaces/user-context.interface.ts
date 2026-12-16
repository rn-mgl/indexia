import type { BaseUser } from "@/interfaces/user.interface";

export interface UserContextValue {
  user: BaseUser | null;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
  applyUser: (user: BaseUser) => void;
  adjustCredits: (delta: number) => void;
  animateCreditsTo: (target: number) => void;
  displayedCredits: number;
}
