import type {
  JudgeRoundApiResponse,
  JudgeRoundResult,
  JudgeSettlementResult,
  SettleRoundApiResponse,
} from "@/interfaces/judge.interface";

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
): Promise<JudgeSettlementResult> => {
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

  return resolve.data.settlement;
};
