import type { BaseBet, PlacedBet, PlaceBetPayload } from "@/interfaces/bet.interface";
import { requestApi } from "@/utils/api.util";

export const placeBet = (payload: PlaceBetPayload) =>
  requestApi<PlacedBet>("/api/bet", "POST", payload);

export const fetchRoundBet = async (roundId: string): Promise<BaseBet | null> => {
  const { bet } = await requestApi<{ bet: BaseBet | null }>(
    `/api/bet/${encodeURIComponent(roundId)}?lookup=round`,
  );

  return bet;
};
