import React from "react";
import type { ReplayBoardProps } from "@/interfaces/score.interface";

// Frame shared by the score games: an SVG board with a live scoreboard below.
const ReplayBoard = (props: React.PropsWithChildren<ReplayBoardProps>) => {
  const { width, height, label, stats = [], className = "aspect-2/1" } = props;

  return (
    <div className="flex w-full flex-col gap-2">
      <div className={`relative w-full overflow-hidden rounded-md bg-background/40 ${className}`}>
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
          {props.children}
        </svg>
      </div>

      {stats.length > 0 && (
        <dl className="flex w-full flex-row items-center justify-between gap-2 font-mono text-xs">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-row gap-1">
              <dt className="text-text/40">{stat.label}</dt>
              <dd className="text-text">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
};

export default ReplayBoard;
