"use client";

import React from "react";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { PositionedNode, SearchAnimationProps } from "@/interfaces/search.interface";
import { layoutTree } from "@/utils/tree.util";

const SearchAnimation = (props: SearchAnimationProps) => {
  const { tree, rootId, targetId, doneColorClassName = "bg-primary", showValues = true } = props;
  const { frame, isLastFrame } = useFramePlayback(props);

  const positioned = React.useMemo(() => layoutTree(tree, rootId), [tree, rootId]);
  const parentByChildId = React.useMemo(() => {
    const parents = new Map<string, PositionedNode>();

    for (const node of positioned) {
      if (node.left_id) parents.set(node.left_id, node);
      if (node.right_id) parents.set(node.right_id, node);
    }

    return parents;
  }, [positioned]);

  const visited = new Set(frame.visited_ids);
  const frontier = new Set(frame.frontier_ids);
  const path = new Set(frame.path_ids);
  const current = frame.current_id;
  const isDone = frame.found && isLastFrame;

  const edges = positioned.map((node) => {
    const parent = parentByChildId.get(node.id);
    if (!parent) return null;

    const isActive = path.has(parent.id) && path.has(node.id);
    const activeColor = isDone ? "stroke-accent" : "stroke-secondary";

    return (
      <line
        key={node.id}
        x1={parent.x}
        y1={parent.y}
        x2={node.x}
        y2={node.y}
        className={isActive ? activeColor : "stroke-muted"}
        strokeWidth={isActive ? 1.4 : 0.7}
      />
    );
  });

  const nodes = positioned.map((node) => {
    const isTarget = node.id === targetId;
    const isCurrent = node.id === current;
    const isPath = path.has(node.id);
    const isVisited = visited.has(node.id);
    const isFrontier = frontier.has(node.id);
    const isFoundNode = isDone && isTarget && isPath;

    let cls = "bg-muted border-text/20 text-text/70";
    if (isFoundNode) cls = `${doneColorClassName} border-transparent text-background`;
    else if (isCurrent) cls = "bg-secondary border-secondary text-background";
    else if (isTarget) cls = "bg-accent/30 border-accent text-accent";
    else if (isPath && isDone) cls = "bg-accent/60 border-accent text-background";
    else if (isVisited) cls = "bg-primary/70 border-primary/40 text-background";
    else if (isFrontier) cls = "bg-secondary/25 border-secondary/50 text-text";

    return (
      <div
        key={node.id}
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center text-[0.42rem] leading-none font-mono transition-colors duration-150 ${cls}`}
        style={{ left: `${node.x}%`, top: `${node.y}%`, width: "0.95rem", height: "0.95rem" }}
        title={`value ${node.value}${isTarget ? " (target)" : ""}`}
      >
        {showValues ? node.value : null}
      </div>
    );
  });

  return (
    <div className="relative w-full rounded-md bg-background/40 overflow-hidden aspect-3/1">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges}
      </svg>
      {nodes}
    </div>
  );
};

export default SearchAnimation;
