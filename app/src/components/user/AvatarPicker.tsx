"use client";

import React from "react";
import Avatar from "@/components/user/Avatar";
import { AVATAR_ACCEPTED_TYPES, AVATAR_NOTES } from "@/configs/avatar.config";
import type { AvatarPickerProps } from "@/interfaces/avatar.interface";

const AvatarPicker = (props: AvatarPickerProps) => {
  const { draft, savedUrl, isReading, isDisabled } = props;
  const inputRef = React.useRef<HTMLInputElement>(null);

  const shownUrl = (() => {
    switch (draft.status) {
      case "replaced":
        return draft.previewUrl;
      case "removed":
        return null;
      case "kept":
        return savedUrl;
    }
  })();

  const note = AVATAR_NOTES[isReading ? "reading" : draft.status];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    // Cleared so choosing the same file again still counts as a change.
    event.target.value = "";
    if (file) props.onPick(file);
  };

  const openFiles = () => inputRef.current?.click();

  const buttonClass =
    "rounded-lg border border-text/20 px-3 py-2 font-body text-xs font-medium transition-colors enabled:hover:border-text/50 disabled:opacity-50";

  return (
    <div className="flex w-full flex-col items-center gap-4 t:flex-row">
      <button
        type="button"
        onClick={openFiles}
        disabled={isDisabled}
        autoFocus
        aria-label="Choose a profile picture"
        className={`rounded-full border-2 transition-colors ${draft.status === "kept" ? "border-text/20 enabled:hover:border-primary" : "border-primary"} ${isReading ? "animate-pulse" : ""}`}
      >
        <Avatar name={props.name} imageUrl={shownUrl} size="lg" />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={AVATAR_ACCEPTED_TYPES}
        onChange={handleChange}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-2 t:items-start">
        <div className="flex flex-row flex-wrap justify-center gap-2">
          <button type="button" onClick={openFiles} disabled={isDisabled} className={`${buttonClass} text-text`}>
            {shownUrl ? "Change picture" : "Upload picture"}
          </button>

          {draft.status === "kept" && savedUrl && (
            <button type="button" onClick={props.onRemove} disabled={isDisabled} className={`${buttonClass} text-danger`}>
              Remove
            </button>
          )}

          {draft.status !== "kept" && (
            <button type="button" onClick={props.onReset} disabled={isDisabled} className={`${buttonClass} text-text`}>
              {draft.status === "removed" ? "Keep picture" : "Undo"}
            </button>
          )}
        </div>

        <p role="status" className="text-center font-body text-xs text-text/50 t:text-left">
          {note}
        </p>
      </div>
    </div>
  );
};

export default AvatarPicker;
