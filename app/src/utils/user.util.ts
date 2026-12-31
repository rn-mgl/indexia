import type { UserProfile } from "@/interfaces/profile.interface";
import type { BaseUser } from "@/interfaces/user.interface";
import { requestApi } from "@/utils/api.util";

export const fetchMe = async (): Promise<BaseUser> => {
  const { user } = await requestApi<{ user: BaseUser }>("/api/user/me");

  return user;
};

export const fetchProfile = async (): Promise<UserProfile> => {
  const { profile } = await requestApi<{ profile: UserProfile }>("/api/user/me?action=profile");

  return profile;
};

export const updateName = async (name: string): Promise<BaseUser> => {
  const { user } = await requestApi<{ user: BaseUser }>("/api/user/me?action=name", "PATCH", { name });

  return user;
};

export const uploadAvatar = async (file: Blob): Promise<BaseUser> => {
  const { user } = await requestApi<{ user: BaseUser }>("/api/user/me?action=image", "PATCH", file);

  return user;
};

export const removeAvatar = async (): Promise<BaseUser> => {
  const { user } = await requestApi<{ user: BaseUser }>("/api/user/me?action=image", "DELETE");

  return user;
};

export const formatJoinedAt = (createdAt: string) =>
  new Date(createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" });
