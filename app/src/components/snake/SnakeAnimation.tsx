"use client";

import ReplayBoard from "@/components/score/ReplayBoard";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { SnakeAnimationProps } from "@/interfaces/snake.interface";
import { toCellCenter } from "@/utils/grid.util";

const SnakeAnimation = (props: SnakeAnimationProps) => {
  const { cols, rows, showStats = true, className = "aspect-7/3" } = props;
  const { frame, isLastFrame } = useFramePlayback(props);

  const points = frame.body_indices.map((index) => toCellCenter(index, cols));
  const head = points[0];
  const food = frame.food_index === null ? null : toCellCenter(frame.food_index, cols);

  const status = (() => {
    if (!frame.alive) return "Trapped";
    return isLastFrame ? "Survived" : "Alive";
  })();

  const stats = [
    { label: "Length", value: frame.body_indices.length },
    { label: "Status", value: status },
  ];

  return (
    <ReplayBoard width={cols} height={rows} label="Snake chasing food" stats={showStats ? stats : []} className={className}>
      <rect width={cols} height={rows} className="fill-surface" />
      {food && <circle cx={food.x} cy={food.y} r={0.3} className="fill-accent" />}
      <polyline
        points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth={0.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={frame.alive ? "stroke-primary" : "stroke-danger"}
      />
      <circle cx={head.x} cy={head.y} r={0.22} className="fill-background" />
    </ReplayBoard>
  );
};

export default SnakeAnimation;
