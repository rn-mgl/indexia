import type { BaseBet, StakeAmount } from "@/interfaces/bet.interface";
import type { BaseRound, RoundResults } from "@/interfaces/round.interface";

// Round state includes the countdown displayed in the UI.
export interface RoundState extends BaseRound {
  secondsLeft: number;
  isRoundComplete: boolean;
}

// Bet state includes the current user selection and lock status.
export interface BetState {
  selectedAlgorithm: string;
  selectedStake: StakeAmount;
  isLocking: boolean;
  betLocked: boolean;
  // What the bet was paid. Null until the winner has been shown.
  payout: number | null;
  isSelectionDisabled: boolean;
}

export interface AlgorithmOption<Id extends string = string> {
  id: Id;
  label: string;
  description: string;
  multiplier: number;
}

export interface GameOption {
  id: string;
  name: string;
  description: string;
}

export interface GameContextValue {
  round: RoundState;
  bet: BetState;
  latestRoundId: string;
  results: RoundResults | null;
  isJudging: boolean;
  judgeError: string;
  retryJudge: () => void;
  handleSettleRound: () => Promise<void>;
  isSettling: boolean;
  settleError: string;
  handleSelect: (algorithmId: string) => void;
  handleSelectedStake: (stake: StakeAmount) => void;
  handleLocking: (isLocking: boolean) => void;
  handleBetPlaced: (bet: BaseBet) => void;
  streak: number | null;
}

export interface GameShellProps {
  showTabs?: boolean;
}

export interface GameGraphicProps {
  gameId: string;
}

export interface GraphicBadgeProps {
  label: string;
}

export interface GraphicCountProps {
  value: number;
}

export interface BetPanelProps {
  selectedOption: AlgorithmOption | null;
}

export interface StreakBadgeProps {
  streak: number | null;
}

export interface GameProviderProps {
  gameType: string;
  roundId: string;
}
