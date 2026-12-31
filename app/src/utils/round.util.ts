import { ROUND_DURATION_MS } from "@/configs/round.config";
import type { BaseRound } from "@/interfaces/round.interface";
import { requestApi } from "@/utils/api.util";

export const formatRoundTime = (secondsLeft: number) => {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return `${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;
};

// Rounded up, so it only reaches zero once the round is really over.
export const getSecondsLeft = (createdAt: string) => {
  const remaining = new Date(createdAt).getTime() + ROUND_DURATION_MS - Date.now();

  return Math.max(0, Math.ceil(remaining / 1000));
};

export const isRoundInCurrentWindow = (
  createdAt: string,
  now: Date = new Date(),
) => {
  const createdTime = new Date(createdAt).getTime();

  if (Number.isNaN(createdTime)) return false;

  const currentWindowStart =
    Math.floor(now.getTime() / ROUND_DURATION_MS) * ROUND_DURATION_MS;

  const roundWindowStart =
    Math.floor(createdTime / ROUND_DURATION_MS) * ROUND_DURATION_MS;

  return currentWindowStart === roundWindowStart;
};

export const getRoundPath = (gameType: string, roundId: string) => `/indexia/${gameType}/${roundId}`;

export const fetchLatestRound = async (gameType: string): Promise<BaseRound> => {
  const { round } = await requestApi<{ round: BaseRound }>(
    `/api/round/${encodeURIComponent(gameType)}?lookup=latest`,
  );

  return round;
};

export const fetchRoundById = async (id: string): Promise<BaseRound> => {
  const { round } = await requestApi<{ round: BaseRound }>(`/api/round/${id}`);

  return round;
};

export const formatDuration = (durationMs: number) => `${durationMs.toFixed(3)}ms`;
