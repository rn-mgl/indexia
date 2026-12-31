import {
  AVATAR_PRELOAD_LIMIT_MS,
  AVATAR_UPLOAD_QUALITY,
  AVATAR_UPLOAD_SIZE,
  AVATAR_UPLOAD_TYPE,
} from "@/configs/avatar.config";

export const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0] ?? "")
    .join("")
    .toUpperCase();

// Cuts out the middle square and shrinks it, so a large phone photo uploads
// quickly. Redrawing it also drops hidden data such as where it was taken.
export const cropAvatar = async (file: File): Promise<Blob> => {
  const bitmap = await createImageBitmap(file);

  try {
    const canvas = document.createElement("canvas");
    canvas.width = AVATAR_UPLOAD_SIZE;
    canvas.height = AVATAR_UPLOAD_SIZE;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser can't edit pictures.");

    const side = Math.min(bitmap.width, bitmap.height);
    const left = (bitmap.width - side) / 2;
    const top = (bitmap.height - side) / 2;

    // JPEG has no transparency, and see-through areas would turn black.
    context.fillStyle = "white";
    context.fillRect(0, 0, AVATAR_UPLOAD_SIZE, AVATAR_UPLOAD_SIZE);
    context.imageSmoothingQuality = "high";
    context.drawImage(bitmap, left, top, side, side, 0, 0, AVATAR_UPLOAD_SIZE, AVATAR_UPLOAD_SIZE);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("The picture couldn't be prepared."))),
        AVATAR_UPLOAD_TYPE,
        AVATAR_UPLOAD_QUALITY,
      );
    });
  } finally {
    bitmap.close();
  }
};

// Loads the saved picture before it replaces the preview, so it never flashes.
export const preloadAvatar = async (url: string | null) => {
  if (!url) return;

  const image = new Image();
  image.src = url;

  await Promise.race([
    image.decode().catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, AVATAR_PRELOAD_LIMIT_MS)),
  ]);
};
