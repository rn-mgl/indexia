// What saving will do to the picture. Nothing is sent before that.
export type AvatarDraft =
  | { status: "kept" }
  | { status: "removed" }
  | { status: "replaced"; file: Blob; previewUrl: string };

export type AvatarSize = "sm" | "lg";

export interface AvatarProps {
  name: string;
  imageUrl: string | null;
  size: AvatarSize;
}

export interface AvatarStyle {
  box: string;
  pixels: number;
}

export interface AvatarPickerProps {
  name: string;
  savedUrl: string | null;
  draft: AvatarDraft;
  isReading: boolean;
  isDisabled: boolean;
  onPick: (file: File) => void;
  onRemove: () => void;
  onReset: () => void;
}
