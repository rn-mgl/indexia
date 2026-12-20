import type { ApiResponse } from "@/interfaces/api.interface";
import type { BaseUser } from "@/interfaces/user.interface";

export type StakeAmount = 25 | 50 | 75 | 100;

export type BetPrediction = string;

export interface BaseBet {
  amount: number;
  created_at: string;
  credited_at?: string | null;
  id: string;
  payout: number;
  prediction: BetPrediction;
  round_id: string;
  user_id: string;
}

export type PlaceBetPayload = Pick<BaseBet, "amount" | "prediction" | "round_id">;

export type PlaceBetApiResponse = ApiResponse<{
  bet: BaseBet;
  user?: BaseUser;
  message: string;
}>;

export type GetBetApiResponse = ApiResponse<{ bet: BaseBet | null }>;
