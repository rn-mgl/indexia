"use client";

import React from "react";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { PositionedNode, SearchAnimationProps, SearchTreeNode } from "@/interfaces/search.interface";

const layoutTree = (tree: readonly SearchTreeNode[], rootId: string): PositionedNode[] => {
  const byId = new Map(tree.map((node) => [node.id, node]));
  if (!byId.get(rootId)) return [];

  const positions = new Map<string, { x: number; y: number; depth: number }>();
  let leafIndex = 0;
  const leafGap = 18;

  const walk = (id: string | null, depth: number): number => {
    if (!id) return leafIndex;
    const node = byId.get(id);
    if (!node) return leafIndex;

    if (!node.left_id && !node.right_id) {
      const x = leafIndex * leafGap + 10;
      leafIndex += 1;
      positions.set(id, { x, y: 0, depth });
      return x;
    }

    const leftX = walk(node.left_id, depth + 1);
    const rightX = walk(node.right_id, depth + 1);
    const x = node.left_id && node.right_id ? (leftX + rightX) / 2 : (node.left_id ? leftX : rightX);
    positions.set(id, { x, y: 0, depth });
    return x;
  };

  walk(rootId, 0);
  const values = Array.from(positions.values());
  const maxX = Math.max(20, ...values.map((p) => p.x)) + 10;
  const maxDepth = Math.max(1, ...values.map((p) => p.depth));
  const xPad = 8;
  const yPad = 10;

  return tree.flatMap((node) => {
    const pos = positions.get(node.id);
    if (!pos) return [];
    const x = xPad + ((pos.x / maxX) * (100 - xPad * 2));
    const y = yPad + ((pos.depth / maxDepth) * (100 - yPad * 2));
    return [{ ...node, x, y }];
  });
};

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
