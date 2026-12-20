"use client";

import React from "react";
import type { SearchFrame, SearchTreeNode } from "@/interfaces/search.interface";

interface Props {
  tree: readonly SearchTreeNode[];
  rootId: string;
  targetId: string;
  frames?: readonly SearchFrame[];
  durationMs?: number;
  paused?: boolean;
  loop?: boolean;
  onFinish?: () => void;
  doneColorClassName?: string;
  showValues?: boolean;
  className?: string;
}

type PositionedNode = SearchTreeNode & { x: number; y: number };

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

export default function SearchAnimation(props: Props) {
  const { tree, rootId, targetId, frames = [], durationMs = 1600, paused = false, loop = false, onFinish, doneColorClassName, showValues = true, className } = props;
  const [playback, setPlayback] = React.useState({ key: "", frameIndex: 0 });
  const finishedRef = React.useRef(false);
  const playbackKey = `${rootId}:${targetId}:${frames.length}:${durationMs}`;

  const frameCount = Math.max(frames.length, 1);
  const stepMs = Math.max(40, Math.round(durationMs / frameCount));
  const frameIndex = playback.key === playbackKey ? playback.frameIndex : 0;
  const clampedIndex = Math.min(frameIndex, Math.max(frames.length - 1, 0));
  const frame = frames[clampedIndex];
  const isDone = frames.length > 0 && clampedIndex >= frames.length - 1;

  React.useEffect(() => {
    finishedRef.current = false;
  }, [playbackKey]);

  React.useEffect(() => {
    if (paused) return;

    if (frames.length === 0) {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinish?.();
      return;
    }

    if (isDone && !loop) {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinish?.();
      return;
    }

    const timeoutId = setTimeout(() => {
      setPlayback((prev) => {
        const current = prev.key === playbackKey ? prev.frameIndex : 0;
        const next = current + 1;
        if (next >= frames.length) return { key: playbackKey, frameIndex: loop ? 0 : current };
        return { key: playbackKey, frameIndex: next };
      });
    }, stepMs);

    return () => clearTimeout(timeoutId);
  }, [paused, frames, isDone, loop, onFinish, stepMs, frameIndex, playbackKey]);

  const positioned = React.useMemo(() => layoutTree(tree, rootId), [tree, rootId]);
  const byId = React.useMemo(() => new Map(positioned.map((n) => [n.id, n])), [positioned]);

  const visited = new Set(frame?.visited_ids ?? []);
  const frontier = new Set(frame?.frontier_ids ?? []);
  const path = new Set(frame?.path_ids ?? []);
  const current = frame?.current_id ?? null;
  const found = frame?.found ?? false;
  const doneNodeClass = doneColorClassName ?? "bg-[#A3FF12]";

  const edges = positioned.flatMap((node) => {
    const children = [node.left_id, node.right_id].filter(Boolean) as string[];
    return children.flatMap((childId) => {
      const child = byId.get(childId);
      if (!child) return [];
      const active = path.has(node.id) && path.has(child.id);
      return [
        <line
          key={`${node.id}-${childId}`}
          x1={node.x}
          y1={node.y}
          x2={child.x}
          y2={child.y}
          stroke={active ? (found && isDone ? "#FFB547" : "#00D9F5") : "#3B4560"}
          strokeWidth={active ? 1.4 : 0.7}
        />,
      ];
    });
  });

  return (
    <div className={`relative w-full rounded-md bg-background/40 overflow-hidden ${className ?? "aspect-[3/1]"}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges}
      </svg>
      {positioned.map((node) => {
        const isTarget = node.id === targetId;
        const isCurrent = node.id === current;
        const isPath = path.has(node.id);
        const isVisited = visited.has(node.id);
        const isFrontier = frontier.has(node.id);
        const isFoundNode = found && isDone && node.id === targetId && isPath;

        let cls = "bg-[#3B4560] border-text/20 text-text/70";
        if (isFoundNode) cls = `${doneNodeClass} border-transparent text-background`;
        else if (isCurrent) cls = "bg-secondary border-secondary text-background";
        else if (isTarget) cls = "bg-accent/30 border-accent text-accent";
        else if (isPath && isDone && found) cls = "bg-accent/60 border-accent text-background";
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
      })}
    </div>
  );
}
