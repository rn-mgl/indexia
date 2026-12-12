import { ApiResponse } from "@/interfaces/api.interface";
import { SortingAlgorithmId } from "@/interfaces/sorting.interface";

export type StakeAmount = 0 | 25 | 50 | 75 | 100;

export interface BaseBet {
  id: string;
  user_id: string;
  round_id: string;
  prediction: string;
  amount: StakeAmount;
  payout: number;
  created_at: string;
}

export interface PlaceBetPayload {
  amount: StakeAmount;
  payout: number;
  prediction: SortingAlgorithmId;
  round_id: string;
}

export interface UpdateBetPayload {
  payout: number;
}

export type GetBetApiResponse = ApiResponse<{ bet: BaseBet }>;

export type PlaceBetApiResponse = ApiResponse<{ bet: BaseBet }>;

export type UpdateBetApiResponse = ApiResponse<{ bet: BaseBet }>;
