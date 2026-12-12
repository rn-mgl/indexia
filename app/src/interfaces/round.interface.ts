import { ApiResponse } from "@/interfaces/api.interface";

export interface BaseRound {
  id: string;
  input_data: Record<string, unknown>;
  completed_at: string | null;
  created_at: string;
  game_type: string;
  results: Record<string, unknown> | null;
  status: string;
  winner: string | null;
}

export type GetRoundApiResponse = ApiResponse<{ round: BaseRound }>;
