import type { StreakBadgeProps } from "@/interfaces/game.interface";

// Hidden until the streak is known.
const StreakBadge = (props: StreakBadgeProps) => props.streak !== null && (
  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-text/10 bg-background px-2 py-1 font-mono text-xs text-text/70 whitespace-nowrap">
    <span aria-hidden="true">🔥</span>
    <span>{props.streak} streak</span>
  </span>
);

export default StreakBadge;
