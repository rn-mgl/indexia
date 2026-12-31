"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { OUTCOME_STYLES } from "@/configs/activity.config";
import { getGameName } from "@/configs/game.config";
import type { ActivityRowProps } from "@/interfaces/activity.interface";
import { formatNet, formatPlayedAt } from "@/utils/activity.util";
import { getRoundPath } from "@/utils/round.util";

const ActivityRow = (props: ActivityRowProps) => {
  const { entry } = props;
  const router = useRouter();

  const href = getRoundPath(entry.game_type, entry.round_id);
  const style = OUTCOME_STYLES[entry.outcome];

  // The link is there for keyboards and new tabs. It handles its own clicks.
  const handleRowClick = (event: React.MouseEvent<HTMLTableRowElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) return;

    router.push(href);
  };

  return (
    <tr
      onClick={handleRowClick}
      className="cursor-pointer border-t border-text/10 transition-colors duration-200 hover:bg-text/5"
    >
      <td className="p-3">
        <Link href={href} className="font-header text-sm font-medium text-text hover:text-primary">
          {getGameName(entry.game_type)}
        </Link>
        <p className="font-body text-xs text-text/40">
          Round #{entry.round_number} · {formatPlayedAt(entry.created_at)}
        </p>
      </td>

      <td className="p-3">
        <span className={`rounded-full px-2 py-1 font-mono text-xs ${style.badge}`}>{style.label}</span>
      </td>

      <td className={`p-3 text-right font-mono text-sm tabular-nums ${style.net}`}>
        {entry.outcome === "pending" ? "—" : formatNet(entry.net)}
      </td>
    </tr>
  );
};

export default ActivityRow;
