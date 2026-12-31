import React from "react";
import { AVATAR_UNREADABLE_TOAST, KEPT_AVATAR } from "@/configs/avatar.config";
import type { AvatarDraft } from "@/interfaces/avatar.interface";
import { cropAvatar } from "@/utils/avatar.util";
import { notify } from "@/utils/toast.util";

// The picture as it will be once saved. Leaving without saving drops it.
export const useAvatarDraft = () => {
  const [draft, setDraft] = React.useState<AvatarDraft>(KEPT_AVATAR);
  const [isReading, setIsReading] = React.useState(false);

  // The preview link holds the file in memory until it is released.
  const previewUrlRef = React.useRef("");
  // Goes up with every change, so a slow file can't replace a later choice.
  const changeRef = React.useRef(0);

  const releasePreview = React.useCallback(() => {
    changeRef.current += 1;
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = "";
  }, []);

  React.useEffect(() => releasePreview, [releasePreview]);

  const changeTo = (next: AvatarDraft) => {
    releasePreview();
    setIsReading(false);
    setDraft(next);
  };

  const pick = async (file: File) => {
    changeRef.current += 1;
    const change = changeRef.current;
    setIsReading(true);

    try {
      const cropped = await cropAvatar(file);

      if (change !== changeRef.current) return;

      const previewUrl = URL.createObjectURL(cropped);
      changeTo({ status: "replaced", file: cropped, previewUrl });
      previewUrlRef.current = previewUrl;
    } catch (error) {
      console.log(error);

      if (change !== changeRef.current) return;

      // Whatever was chosen before this file stays as it was.
      setIsReading(false);
      notify.error(AVATAR_UNREADABLE_TOAST);
    }
  };

  return {
    draft,
    isReading,
    pick,
    remove: () => changeTo({ status: "removed" }),
    reset: () => changeTo(KEPT_AVATAR),
  };
};
