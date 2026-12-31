"use client";

import { PROFILE_COPY } from "@/configs/profile.config";
import GameShell from "@/features/indexia/GameShell";
import ActivityTable from "@/features/profile/ActivityTable";
import ProfileBanner from "@/features/profile/ProfileBanner";
import { useActivity } from "@/hooks/activity.hook";
import { useProfile } from "@/hooks/profile.hook";
import { useUser } from "@/hooks/user.hook";

const ProfileView = () => {
  const { user, isLoading } = useUser();
  const activity = useActivity();
  const { profile, error, retry } = useProfile(activity.hasPending);

  return (
    <GameShell showTabs>
      <div className="flex h-auto w-full flex-col items-start justify-start gap-8 p-4">
        {user && <ProfileBanner user={user} profile={profile} error={error} onRetry={retry} />}

        {!user && isLoading && <div className="h-72 w-full animate-pulse rounded-xl bg-surface" />}

        {!user && !isLoading && (
          <p role="alert" className="font-body text-sm text-danger">
            {PROFILE_COPY.loadFailed}
          </p>
        )}

        <ActivityTable {...activity} />
      </div>
    </GameShell>
  );
};

export default ProfileView;
