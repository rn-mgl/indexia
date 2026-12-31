import type { AvatarDraft, AvatarSize, AvatarStyle } from "@/interfaces/avatar.interface";

// Pictures are cropped to a square of this size before they are uploaded.
export const AVATAR_UPLOAD_SIZE = 512;

export const AVATAR_UPLOAD_TYPE = "image/jpeg";

export const AVATAR_UPLOAD_QUALITY = 0.9;

export const AVATAR_ACCEPTED_TYPES = "image/jpeg,image/png,image/webp";

// The picture is already saved by then, so a slow one must not hold up the form.
export const AVATAR_PRELOAD_LIMIT_MS = 3000;

export const KEPT_AVATAR: AvatarDraft = { status: "kept" };

export const AVATAR_STYLES: Record<AvatarSize, AvatarStyle> = {
  sm: { box: "h-8 w-8 text-xs", pixels: 32 },
  lg: { box: "h-28 w-28 text-3xl", pixels: 112 },
};

export const AVATAR_NOTES: Record<AvatarDraft["status"] | "reading", string> = {
  reading: "Opening picture...",
  replaced: "New picture. Save to keep it.",
  removed: "Your picture will be removed when you save.",
  kept: "JPEG, PNG or WebP. The middle of the picture is used.",
};

export const AVATAR_UNREADABLE_TOAST = {
  title: "Couldn't open that picture",
  message: "Try another JPEG, PNG or WebP. This one may be damaged or too large.",
};
