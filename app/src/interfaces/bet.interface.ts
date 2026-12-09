import { ApiResponse } from "./api.interface";

export interface BaseBet {
  id: string;
  user_id: string;
  round_id: string;
  prediction: string;
  amount: 0 | 25 | 50 | 75 | 100;
  payout: number;
  created_at: string;
}

export type GetBetApiResponse = ApiResponse<{ bet: BaseBet }>;
