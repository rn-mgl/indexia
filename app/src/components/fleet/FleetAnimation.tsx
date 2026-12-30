"use client";

import ReplayBoard from "@/components/score/ReplayBoard";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { FleetAnimationProps } from "@/interfaces/fleet.interface";
import { toCellCenter, toCellPath } from "@/utils/grid.util";

const FleetAnimation = (props: FleetAnimationProps) => {
  const { cols, rows, ships, showStats = true, className } = props;
  const { frame } = useFramePlayback(props);

  const sunkCells = new Set(frame.sunk_indices);
  const sunkCount = ships.filter((ship) => sunkCells.has(ship[0])).length;
  const shotCount = frame.miss_indices.length + frame.hit_indices.length + frame.sunk_indices.length;
  const lastShot = frame.last_index === null ? null : toCellCenter(frame.last_index, cols);

  const misses = frame.miss_indices.map((index) => {
    const { x, y } = toCellCenter(index, cols);

    return <circle key={index} cx={x} cy={y} r={0.14} className="fill-text/40" />;
  });

  const stats = [
    { label: "Shots", value: shotCount },
    { label: "Sunk", value: `${sunkCount}/${ships.length}` },
  ];

  return (
    <ReplayBoard width={cols} height={rows} label="Shots fired at a hidden fleet" stats={showStats ? stats : []} className={className}>
      <rect width={cols} height={rows} className="fill-secondary/10" />
      <path d={toCellPath(ships.flat(), cols)} className="fill-muted" />
      <path d={toCellPath(frame.hit_indices, cols)} className="fill-accent" />
      <path d={toCellPath(frame.sunk_indices, cols)} className="fill-danger" />
      {misses}
      {lastShot && (
        <circle cx={lastShot.x} cy={lastShot.y} r={0.42} fill="none" strokeWidth={0.14} className="stroke-text" />
      )}
    </ReplayBoard>
  );
};

export default FleetAnimation;
