import React from "react";
import { useUser } from "@/hooks/user.hook";
import type { UserProfile } from "@/interfaces/profile.interface";
import { getErrorMessage } from "@/utils/api.util";
import { fetchProfile } from "@/utils/user.util";

// Loads again once a pending round is settled, so the record and the credits
// match the activity table.
export const useProfile = (hasPending: boolean) => {
  const { refreshUser } = useUser();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [error, setError] = React.useState("");
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const next = await fetchProfile();

        if (ignore) return;

        setProfile(next);
        setError("");
      } catch (error) {
        console.log(error);

        if (!ignore) setError(getErrorMessage(error, "Please try again."));
      }
    };

    load();
    refreshUser();

    return () => {
      ignore = true;
    };
  }, [attempt, hasPending, refreshUser]);

  const retry = () => {
    setError("");
    setAttempt((previous) => previous + 1);
  };

  return { profile, error: profile ? "" : error, retry };
};
