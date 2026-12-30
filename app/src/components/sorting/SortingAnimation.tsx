"use client";

import { MIN_TRANSITION_MS } from "@/configs/playback.config";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { SortingAnimationProps } from "@/interfaces/sorting.interface";

const SortingAnimation = (props: SortingAnimationProps) => {
  const { frames, durationMs = 0, doneColorClassName = "bg-primary" } = props;
  const { frame, isLastFrame } = useFramePlayback(props);

  const transitionDuration = `${Math.max(MIN_TRANSITION_MS, durationMs / frames.length)}ms`;
  const valueCount = frame.values.length;
  const maxValue = Math.max(1, ...frame.values);
  const occurrences = new Map<number, number>();

  const bars = frame.values.map((value, index) => {
    // Equal values need their own key so each bar keeps its identity as it moves.
    const occurrence = occurrences.get(value) ?? 0;
    occurrences.set(value, occurrence + 1);

    let color = "bg-muted";
    if (frame.settledIndices.includes(index)) color = isLastFrame ? doneColorClassName : "bg-primary";
    else if (frame.activeIndices.includes(index)) color = "bg-secondary";
    else if (index === frame.pivotIndex) color = "bg-accent";

    return (
      <div
        key={`${value}-${occurrence}`}
        className="absolute inset-y-0 left-0 box-border flex items-end px-px transition-transform ease-in-out"
        style={{
          width: `${100 / valueCount}%`,
          transform: `translateX(${index * 100}%)`,
          transitionDuration,
        }}
      >
        <div
          className={`w-full rounded-t-xs transition-colors ${color}`}
          style={{ height: `${((value + 1) / (maxValue + 1)) * 100}%`, transitionDuration }}
        />
      </div>
    );
  });

  return <div className="relative w-full aspect-3/1">{bars}</div>;
};

export default SortingAnimation;
