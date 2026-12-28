import type { BaseUser } from "@/interfaces/user.interface";
import { requestApi } from "@/utils/api.util";

export const fetchMe = async (): Promise<BaseUser> => {
  const { user } = await requestApi<{ user: BaseUser }>("/api/user/me");

  return user;
};
