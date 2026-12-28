import type { MazeJudgeResult } from "@/interfaces/maze.interface";
import type { SearchJudgeResult } from "@/interfaces/search.interface";
import type { SortingJudgeResult } from "@/interfaces/sorting.interface";

export type RoundStatus =
  | "pending"
  | "open"
  | "running"
  | "completed"
  | "cancelled";

export type RoundResults = SortingJudgeResult | SearchJudgeResult | MazeJudgeResult;

export interface BaseRound {
  id: string;
  completed_at: string | null;
  created_at: string;
  game_type: string;
  results: RoundResults | null;
  status: RoundStatus;
  winner: string | null;
  round_number: number;
}
