import type { ActivityOutcome, OutcomeStyle } from "@/interfaces/activity.interface";

// How often to look again while a round is still waiting for its result.
export const ACTIVITY_REFRESH_MS = 15_000;

export const OUTCOME_STYLES: Record<ActivityOutcome, OutcomeStyle> = {
  won: { label: "Won", badge: "bg-primary/10 text-primary", net: "text-primary" },
  lost: { label: "Lost", badge: "bg-danger/10 text-danger", net: "text-danger" },
  pending: { label: "Pending", badge: "bg-text/10 text-text/60", net: "text-text/40" },
};

export const ACTIVITY_COPY = {
  title: "Activity",
  description: "Every round you bet on. Pick one to see it again.",
  failed: "Your activity couldn't be loaded.",
  empty: "You haven't played a round yet.",
  emptyPage: "There's nothing on this page.",
};
