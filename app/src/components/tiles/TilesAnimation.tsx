"use client";

import ReplayBoard from "@/components/score/ReplayBoard";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { TilesAnimationProps } from "@/interfaces/tiles.interface";
import { getFontSize, getTileColor } from "@/utils/tiles.util";

const BOARD_SIZE = 4;

const TilesAnimation = (props: TilesAnimationProps) => {
  const { showStats = true, className } = props;
  const { frame } = useFramePlayback(props);

  const cells = frame.board.map((value, index) => {
    const x = index % BOARD_SIZE;
    const y = Math.floor(index / BOARD_SIZE);
    const color = value === 0 ? null : getTileColor(value);

    return (
      <g key={index}>
        <rect
          x={x + 0.05}
          y={y + 0.05}
          width={0.9}
          height={0.9}
          rx={0.1}
          strokeWidth={0.05}
          className={`${color?.tile ?? "fill-surface"} ${index === frame.spawned_index ? "stroke-text" : "stroke-transparent"}`}
        />
        {color && (
          <text
            x={x + 0.5}
            y={y + 0.5}
            fontSize={getFontSize(value)}
            textAnchor="middle"
            dominantBaseline="central"
            className={`font-mono font-bold ${color.text}`}
          >
            {value}
          </text>
        )}
      </g>
    );
  });

  const stats = [
    { label: "Score", value: frame.score },
    { label: "Best tile", value: Math.max(...frame.board) },
  ];

  return (
    <ReplayBoard width={BOARD_SIZE} height={BOARD_SIZE} label="2048 board" stats={showStats ? stats : []} className={className}>
      {cells}
    </ReplayBoard>
  );
};

export default TilesAnimation;
