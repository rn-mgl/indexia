"use client";

import Link from "next/link";
import { ACTIVITY_COPY } from "@/configs/activity.config";
import ActivityRow from "@/features/profile/ActivityRow";
import type { ActivityTableProps } from "@/interfaces/activity.interface";

const ActivityTable = (props: ActivityTableProps) => {
  const { activity, page, isLoading, error, goToPage, retry } = props;

  const pageButtonClass =
    "rounded-lg border border-text/20 px-3 py-2 font-body text-xs text-text transition-colors enabled:hover:border-text/50 disabled:opacity-30";

  const content = (() => {
    if (error) {
      return (
        <div role="alert" className="flex flex-col items-center gap-3 p-8">
          <p className="text-center font-body text-sm text-text/70">{ACTIVITY_COPY.failed} {error}</p>
          <button type="button" onClick={retry} className={pageButtonClass}>
            Try again
          </button>
        </div>
      );
    }

    if (!activity) return <div role="status" aria-label="Loading activity" className="h-40 animate-pulse bg-text/5" />;

    if (activity.entries.length === 0 && activity.page > 1) {
      return (
        <div className="flex flex-col items-center gap-3 p-8">
          <p className="font-body text-sm text-text/50">{ACTIVITY_COPY.emptyPage}</p>
          <button type="button" onClick={() => goToPage(1)} className={pageButtonClass}>
            See the latest rounds
          </button>
        </div>
      );
    }

    if (activity.entries.length === 0) {
      return (
        <div className="flex flex-col items-center gap-3 p-8">
          <p className="font-body text-sm text-text/50">{ACTIVITY_COPY.empty}</p>
          <Link href="/indexia" className="rounded-lg bg-primary px-4 py-2 font-body text-xs font-bold text-background">
            Pick a game
          </Link>
        </div>
      );
    }

    return (
      <table aria-busy={isLoading} className={`w-full text-left transition-opacity ${isLoading ? "opacity-50" : ""}`}>
        <thead>
          <tr className="font-body text-xs text-text/50">
            <th scope="col" className="p-3 font-medium">Game</th>
            <th scope="col" className="p-3 font-medium">Result</th>
            <th scope="col" className="p-3 text-right font-medium whitespace-nowrap">Win / Loss</th>
          </tr>
        </thead>
        <tbody>
          {activity.entries.map((entry) => (
            <ActivityRow key={entry.bet_id} entry={entry} />
          ))}
        </tbody>
      </table>
    );
  })();

  return (
    <section aria-labelledby="activity-title" className="flex w-full flex-col gap-4">
      <div>
        <h2 id="activity-title" className="font-header text-xl font-bold text-text">{ACTIVITY_COPY.title}</h2>
        <p className="font-body text-sm text-text/50">{ACTIVITY_COPY.description}</p>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-text/10 bg-surface">{content}</div>

      {activity && activity.entries.length > 0 && activity.page_count > 1 && (
        <nav aria-label="Activity pages" className="flex flex-row items-center justify-between gap-4">
          <button type="button" onClick={() => goToPage(page - 1)} disabled={isLoading || page === 1} className={pageButtonClass}>
            Newer
          </button>
          <p className="font-mono text-xs text-text/50">
            Page {page} of {activity.page_count}
          </p>
          <button type="button" onClick={() => goToPage(page + 1)} disabled={isLoading || page >= activity.page_count} className={pageButtonClass}>
            Older
          </button>
        </nav>
      )}
    </section>
  );
};

export default ActivityTable;
