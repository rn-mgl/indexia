import { ROUND_DURATION_MS } from "@/configs/round.config";
import type {
  BaseRound,
  GetRoundApiResponse,
} from "@/src/interfaces/round.interface";

// Keep the countdown readable even if the backend sends negative values.
export const formatRoundTime = (minutes: number, seconds: number) => {
  const safeMinutes = Math.max(0, minutes);
  const safeSeconds = Math.max(0, seconds);

  return `${String(safeMinutes).padStart(2, "0")} : ${String(safeSeconds).padStart(2, "0")}`;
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

export const fetchLatestRound = async (gameType?: string): Promise<BaseRound> => {
  const params = gameType ? `?game_type=${encodeURIComponent(gameType)}` : "";
  const response = await fetch(`/api/round${params}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: GetRoundApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data.round;
};

export const fetchRoundById = async (id: string): Promise<BaseRound> => {
  const response = await fetch(`/api/round/${id}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: GetRoundApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data.round;
};
