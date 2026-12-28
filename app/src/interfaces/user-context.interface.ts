export interface UserContextValue {
  isLoading: boolean;
  adjustCredits: (delta: number) => void;
  animateCreditsTo: (target: number) => void;
  displayedCredits: number;
}
