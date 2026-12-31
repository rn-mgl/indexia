import React from "react";
import { useSearchParams } from "next/navigation";
import { ACTIVITY_REFRESH_MS } from "@/configs/activity.config";
import type { ActivityPage } from "@/interfaces/activity.interface";
import { fetchActivity, toPageNumber } from "@/utils/activity.util";
import { getErrorMessage } from "@/utils/api.util";

export const useActivity = () => {
  // Kept in the address, so coming back from a round lands on the same page.
  const page = toPageNumber(useSearchParams().get("page"));

  const [attempt, setAttempt] = React.useState(0);
  const [activity, setActivity] = React.useState<ActivityPage | null>(null);
  const [loadError, setLoadError] = React.useState("");

  // The last page stays on screen until the next one is here.
  const isShown = activity?.page === page;
  // A refresh that fails leaves the rows alone. The next one may work.
  const error = isShown ? "" : loadError;
  const hasPending = activity?.entries.some(({ outcome }) => outcome === "pending") ?? false;

  React.useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const next = await fetchActivity(page);

        if (ignore) return;

        setActivity(next);
        setLoadError("");
      } catch (error) {
        console.log(error);

        if (!ignore) setLoadError(getErrorMessage(error, "Please try again."));
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [page, attempt]);

  React.useEffect(() => {
    if (!hasPending) return;

    const interval = setInterval(() => setAttempt((previous) => previous + 1), ACTIVITY_REFRESH_MS);

    return () => clearInterval(interval);
  }, [hasPending]);

  const goToPage = (next: number) => {
    setLoadError("");
    window.history.replaceState(null, "", `?page=${next}`);
  };

  const retry = () => {
    setLoadError("");
    setAttempt((previous) => previous + 1);
  };

  return { activity, page, isLoading: !error && !isShown, error, hasPending, goToPage, retry };
};
