import type { BaseBet, StakeAmount } from "@/interfaces/bet.interface";
import type { JudgeResult } from "@/interfaces/judge.interface";
import type { BaseRound } from "@/interfaces/round.interface";

// Round state includes the countdown displayed in the UI.
export interface RoundState extends BaseRound {
  minutes: number;
  seconds: number;
  isRoundComplete: boolean;
}

// Bet state includes the current user selection and lock status.
export interface BetState extends BaseBet {
  selectedAlgorithm: string | null;
  selectedStake: StakeAmount;
  betLocked: boolean;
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
  isRoundLoading: boolean;
  judgeResult: JudgeResult | null;
  isJudging: boolean;
  judgeError: string;
  retryJudge: () => void;
  handleSettleRound: () => Promise<void>;
  retrySettle: () => void;
  isSettling: boolean;
  isSettled: boolean;
  settleError: string;
  handleSelect: (algorithmId: string) => void;
  handleSelectedStake: (stake: StakeAmount) => void;
  handleBetPlaced: (bet: BaseBet) => void;
  streak: number;
}
