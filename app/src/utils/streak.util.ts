import { requestApi } from "@/utils/api.util";

export const fetchStreak = async (gameType: string): Promise<number> => {
  const { streak } = await requestApi<{ streak: number }>(
    `/api/streak/${encodeURIComponent(gameType)}`,
  );

  return streak;
};
