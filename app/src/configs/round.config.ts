import type { JudgeState } from "@/interfaces/judge.interface";
import type { BaseRound } from "@/interfaces/round.interface";

// Each round lasts five minutes and refreshes four times per second.
export const ROUND_DURATION_MS = 5 * 60 * 1000;

export const ROUND_TICK_MS = 250;

// Give the client a moment before judging when the countdown reaches zero.
export const JUDGE_DEBOUNCE_MS = 2000;

// Give the scheduler a moment to create the next round after the countdown ends.
export const LATEST_ROUND_DELAY_MS = 1000;

export const INITIAL_ROUND: BaseRound = {
  completed_at: null,
  created_at: "",
  game_type: "",
  id: "",
  results: null,
  status: "pending",
  winner: null,
  round_number: 0,
};

export const INITIAL_JUDGE_STATE: JudgeState = { status: "idle", results: null, error: "" };
