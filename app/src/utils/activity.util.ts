import type { ActivityPage } from "@/interfaces/activity.interface";
import { requestApi } from "@/utils/api.util";

export const fetchActivity = async (page: number): Promise<ActivityPage> => {
  const { activity } = await requestApi<{ activity: ActivityPage }>(`/api/bet?page=${page}`);

  return activity;
};

// The address can be edited by hand, so anything odd means the first page.
export const toPageNumber = (value: string | null) => {
  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
};

export const formatNet = (net: number) => {
  const amount = Math.abs(net).toLocaleString();

  if (net === 0) return amount;

  return net > 0 ? `+${amount}` : `−${amount}`;
};

export const formatPlayedAt = (createdAt: string) =>
  new Date(createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
