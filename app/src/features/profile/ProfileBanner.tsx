"use client";

import React from "react";
import Link from "next/link";
import Avatar from "@/components/user/Avatar";
import { PROFILE_COPY } from "@/configs/profile.config";
import PasswordForm from "@/features/profile/PasswordForm";
import ProfileEditor from "@/features/profile/ProfileEditor";
import ProfileStats from "@/features/profile/ProfileStats";
import type { ProfileBannerProps, ProfileMode } from "@/interfaces/profile.interface";
import { formatJoinedAt } from "@/utils/user.util";

const ProfileBanner = (props: ProfileBannerProps) => {
  const { user, profile, error } = props;
  const [mode, setMode] = React.useState<ProfileMode>("view");

  // The form that was just closed. Its button gets the keyboard focus back.
  const [closedMode, setClosedMode] = React.useState<ProfileMode>("view");

  const close = () => {
    setClosedMode(mode);
    setMode("view");
  };

  const actionClass =
    "rounded-lg border border-text/20 px-3 py-2 text-center font-body text-xs font-medium text-text transition-colors hover:border-text/50";

  const content = (() => {
    switch (mode) {
      case "edit":
        return <ProfileEditor user={user} onClose={close} />;
      case "password":
        return <PasswordForm user={user} onClose={close} />;
      case "view":
        return (
          <>
            <div className="flex w-full flex-col items-center gap-4 t:flex-row t:items-start">
              <div className="-mt-20 rounded-full border-4 border-surface">
                <Avatar name={user.name} imageUrl={user.image} size="lg" />
              </div>

              <div className="w-full min-w-0 flex-1 text-center t:w-auto t:text-left">
                <h1 className="font-header text-2xl font-bold wrap-break-word text-text">{user.name}</h1>
                <p className="truncate font-body text-sm text-text/50">{user.email}</p>
                <p className="font-body text-xs text-text/40">Joined {formatJoinedAt(user.createdAt)}</p>
              </div>

              <div className="flex flex-row flex-wrap justify-center gap-2">
                <button type="button" onClick={() => setMode("edit")} autoFocus={closedMode === "edit"} className={actionClass}>
                  Edit profile
                </button>

                {profile?.has_password && (
                  <button type="button" onClick={() => setMode("password")} autoFocus={closedMode === "password"} className={actionClass}>
                    Change password
                  </button>
                )}

                {/* The emailed link also gives a first password to social logins. */}
                {profile?.has_password === false && (
                  <Link href="/auth/forgot" className={actionClass}>
                    Set a password
                  </Link>
                )}
              </div>
            </div>

            <ProfileStats stats={profile?.stats ?? null} />

            {error && (
              <div role="alert" className="flex w-full flex-row flex-wrap items-center justify-between gap-2">
                <p className="font-body text-sm text-text/70">
                  {PROFILE_COPY.recordFailed} {error}
                </p>
                <button type="button" onClick={props.onRetry} className={actionClass}>
                  Try again
                </button>
              </div>
            )}
          </>
        );
    }
  })();

  return (
    <section aria-label="Your profile" className="w-full overflow-hidden rounded-xl border border-text/10 bg-surface">
      {mode === "view" && <div className="h-28 w-full bg-linear-to-r from-primary/30 to-secondary/20" />}

      <div className="flex w-full flex-col gap-6 p-4 t:p-6">{content}</div>
    </section>
  );
};

export default ProfileBanner;
