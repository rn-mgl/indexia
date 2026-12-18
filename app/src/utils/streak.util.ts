import type { ApiResponse } from "@/interfaces/api.interface";

export type GetStreakApiResponse = ApiResponse<{ streak: number }>;

export const fetchStreak = async (gameType: string): Promise<number> => {
  const response = await fetch(`/api/streak?game_type=${encodeURIComponent(gameType)}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: GetStreakApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data.streak;
};
