"use client";

import React from "react";
import Image from "next/image";
import { AVATAR_STYLES } from "@/configs/avatar.config";
import type { AvatarProps } from "@/interfaces/avatar.interface";
import { getInitials } from "@/utils/avatar.util";

const Avatar = (props: AvatarProps) => {
  const { imageUrl } = props;
  const style = AVATAR_STYLES[props.size];

  const [failedUrl, setFailedUrl] = React.useState<string | null>(null);

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-background font-header font-bold text-primary select-none ${style.box}`}
    >
      {imageUrl && imageUrl !== failedUrl ? (
        // Google refuses pictures requested with a referrer.
        <Image
          key={imageUrl}
          src={imageUrl}
          alt=""
          width={style.pixels}
          height={style.pixels}
          loading="eager"
          unoptimized
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(imageUrl)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{getInitials(props.name)}</span>
      )}
    </span>
  );
};

export default Avatar;
