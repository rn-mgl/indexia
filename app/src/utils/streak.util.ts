import { requestApi } from "@/utils/api.util";

export const fetchStreak = async (gameType: string): Promise<number> => {
  const { streak } = await requestApi<{ streak: number }>(
    `/api/streak?game_type=${encodeURIComponent(gameType)}`,
  );

  return streak;
};
