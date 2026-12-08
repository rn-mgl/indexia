import { ApiResponse } from "./api.interface";

export interface BaseBet {
  id: string;
  user_id: string;
  round_id: string;
  prediction: string;
  amount: number;
  payout: number;
  created_at: string;
}

export type GetBetApiResponse = ApiResponse<{ bet: BaseBet }>;
