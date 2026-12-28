"use client";

import React from "react";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { MazeAnimationProps } from "@/interfaces/maze.interface";

// One path per layer keeps the DOM small while frames change quickly.
const toCellPath = (indices: readonly number[], cols: number) =>
  indices.map((index) => `M${index % cols} ${Math.floor(index / cols)}h1v1h-1z`).join("");

const MazeAnimation = (props: MazeAnimationProps) => {
  const { cols, rows, walls, startIndex, goalIndex, doneColorClassName = "fill-primary", className = "aspect-19/9" } = props;
  const { frame, isLastFrame } = useFramePlayback(props);
  const isDone = frame.found && isLastFrame;

  const wallPath = React.useMemo(() => toCellPath(walls, cols), [walls, cols]);
  const visitedPath = toCellPath(frame.visited_indices, cols);
  const frontierPath = toCellPath(frame.frontier_indices, cols);
  const solutionPath = toCellPath(frame.path_indices, cols);
  const currentPath = frame.current_index === null || isDone ? "" : toCellPath([frame.current_index], cols);

  return (
    <div className={`relative w-full overflow-hidden rounded-md bg-background/40 ${className}`}>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${cols} ${rows}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Maze with a start and a goal"
      >
        <path d={wallPath} className="fill-text/15" />
        <path d={visitedPath} className="fill-primary/25" />
        <path d={frontierPath} className="fill-secondary/40" />
        <path
          d={solutionPath}
          className={isDone ? doneColorClassName : "fill-primary/60"}
        />
        <path d={currentPath} className="fill-secondary" />
        <g shapeRendering="auto" className="stroke-background" strokeWidth={0.12}>
          <circle cx={(startIndex % cols) + 0.5} cy={Math.floor(startIndex / cols) + 0.5} r={0.36} className="fill-text" />
          <circle cx={(goalIndex % cols) + 0.5} cy={Math.floor(goalIndex / cols) + 0.5} r={0.36} className="fill-accent" />
        </g>
      </svg>
    </div>
  );
};

export default MazeAnimation;
