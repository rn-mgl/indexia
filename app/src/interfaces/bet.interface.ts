import { ApiResponse } from "@/interfaces/api.interface";
import { SortingAlgorithmId } from "@/interfaces/sorting.interface";

export type StakeAmount = 0 | 25 | 50 | 75 | 100;

export interface BaseBet {
  id: string;
  user_id: string;
  round_id: string;
  prediction: SortingAlgorithmId;
  amount: StakeAmount;
  payout: number;
  created_at: string;
}

export interface PlaceBetPayload {
  amount: StakeAmount;
  prediction: SortingAlgorithmId;
  round_id: string;
}

export type GetBetApiResponse = ApiResponse<{ bet: BaseBet }>;

export type PlaceBetApiResponse = ApiResponse<{ bet: BaseBet }>;
