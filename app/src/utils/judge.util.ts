import type {
  JudgeRoundApiResponse,
  JudgeRoundResult,
  SettleRoundApiResponse,
  JudgeSettlementResult,
} from "@/interfaces/judge.interface";
import type { BaseUser } from "@/interfaces/user.interface";

export interface SettleRoundResponseData {
  settlement: JudgeSettlementResult;
  user?: BaseUser | null;
}

export const judgeRound = async (
  roundId: string,
): Promise<JudgeRoundResult> => {
  const response = await fetch(`/api/judge/${roundId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: JudgeRoundApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data.judge;
};

export const settleRoundBets = async (
  roundId: string,
): Promise<SettleRoundResponseData> => {
  const response = await fetch(`/api/judge/${roundId}/settle`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: SettleRoundApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data;
};
