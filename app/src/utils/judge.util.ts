import type { SettledRound } from "@/interfaces/judge.interface";
import type { RoundResults } from "@/interfaces/round.interface";
import { requestApi } from "@/utils/api.util";

export const judgeRound = async (roundId: string): Promise<RoundResults> => {
  const { results } = await requestApi<{ results: RoundResults }>("/api/judge", "POST", { round_id: roundId });

  return results;
};

export const settleRound = (roundId: string) =>
  requestApi<SettledRound>(`/api/judge/${roundId}?action=settle`, "PATCH");
