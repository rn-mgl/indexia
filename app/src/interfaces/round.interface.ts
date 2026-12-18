import { ApiResponse } from "@/interfaces/api.interface";
import type {
  SortingJudgeResult,
  SortingRoundInput,
} from "@/interfaces/judge.interface";
import type { SortingAlgorithmId } from "@/interfaces/sorting.interface";

export type RoundStatus =
  | "pending"
  | "open"
  | "running"
  | "completed"
  | "cancelled";

export interface BaseRound {
  id: string;
  input_data: SortingRoundInput;
  completed_at: string | null;
  created_at: string;
  game_type: string;
  results: SortingJudgeResult | null;
  status: RoundStatus;
  winner: SortingAlgorithmId | null;
  round_number: number;
}

export type GetRoundApiResponse = ApiResponse<{ round: BaseRound }>;
