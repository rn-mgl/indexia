import type { ApiResponse } from "@/interfaces/api.interface";
import type { BaseUser } from "@/interfaces/user.interface";

export type GetMeApiResponse = ApiResponse<{ user: BaseUser }>;

export const fetchMe = async (): Promise<BaseUser> => {
  const response = await fetch("/api/user/me", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: GetMeApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.message);
  }

  return resolve.data.user;
};
