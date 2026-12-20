import { ApiResponse } from "@/interfaces/api.interface";
import type { SearchJudgeResult, SearchRoundInput } from "@/interfaces/search.interface";
import type {
  SortingJudgeResult,
  SortingRoundInput,
} from "@/interfaces/judge.interface";

export type RoundStatus =
  | "pending"
  | "open"
  | "running"
  | "completed"
  | "cancelled";

export type RoundGameType =
  | "sorting_showdown"
  | "binary_tree_search_time"
  | "binary_tree_search_lookups";

export type RoundInputData = SortingRoundInput | SearchRoundInput;
export type RoundResults = SortingJudgeResult | SearchJudgeResult;

export interface BaseRound {
  id: string;
  input_data: RoundInputData;
  completed_at: string | null;
  created_at: string;
  game_type: RoundGameType | string;
  results: RoundResults | null;
  status: RoundStatus;
  winner: string | null;
  round_number: number;
}

export type GetRoundApiResponse = ApiResponse<{ round: BaseRound }>;
