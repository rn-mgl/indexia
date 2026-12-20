import type { ApiResponse } from "@/interfaces/api.interface";
import type { BaseBet } from "@/interfaces/bet.interface";
import type { BaseUser } from "@/interfaces/user.interface";
import type { SearchJudgeResult } from "@/interfaces/search.interface";
import type {
  SortFrame,
  SortingAlgorithmId,
} from "@/interfaces/sorting.interface";

export interface SortingRoundInput {
  readonly array: readonly number[];
  readonly algorithms: readonly SortingAlgorithmId[];
}

export interface SortingAlgorithmJudgeResult {
  readonly algorithm: SortingAlgorithmId;
  readonly duration_ms: number;
  readonly frames: readonly SortFrame[];
}

export interface SortingJudgeResult {
  readonly game_type: "sorting_showdown";
  readonly input: SortingRoundInput;
  readonly algorithms: readonly SortingAlgorithmJudgeResult[];
  readonly winner: SortingAlgorithmId;
  readonly settled_at?: string;
}

export type JudgeResult = SortingJudgeResult | SearchJudgeResult;

export interface JudgeRoundResult {
  round_id: string;
  game_type: string;
  results: JudgeResult;
  winner: string;
}

export interface JudgeSettlementResult {
  round_id: string;
  winner: string;
  multiplier: number;
  bet: BaseBet | null;
  settled_at: string;
  user?: BaseUser | null;
}

export type JudgeRoundApiResponse = ApiResponse<{ judge: JudgeRoundResult }>;

export type SettleRoundApiResponse = ApiResponse<{
  settlement: JudgeSettlementResult;
  user?: BaseUser | null;
}>;
