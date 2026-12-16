"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SortingAnimationProps } from "@/src/interfaces/sorting.interface";
import { sortingAlgorithms } from "@/src/utils/sorting.algorithms";
import {
  PAUSE_MS,
  shuffleValues,
  START_VALUES,
  STEP_MS,
} from "@/src/utils/sorting.util";

export default function SortingAnimation(props: SortingAnimationProps) {
  const algorithmId = props.algorithm;
  const initialValues = props.initialValues ?? START_VALUES;
  const providedFrames = props.frames;
  const pauseMs = props.pauseMs ?? PAUSE_MS;
  const paused = props.paused ?? false;
  const loop = props.loop ?? true;
  const onFinish = props.onFinish;

  const sortAlgorithm = sortingAlgorithms[algorithmId];

  const [playback, setPlayback] = useState({
    inputValues: initialValues,
    frameIndex: 0,
  });

  const hasFinished = useRef(false);

  const frames = useMemo(() => {
    if (providedFrames && providedFrames.length > 0) {
      return providedFrames;
    }

    return sortAlgorithm(playback.inputValues);
  }, [providedFrames, sortAlgorithm, playback.inputValues]);

  const frameCount = Math.max(frames.length, 1);
  const stepMs = props.durationMs
    ? Math.max(8, Math.round(props.durationMs / frameCount))
    : (props.stepMs ?? STEP_MS);

  const frameIndex = Math.min(playback.frameIndex, frames.length - 1);
  const currentFrame = frames[frameIndex];

  useEffect(() => {
    if (paused) return;

    const isFinished = frameIndex >= frames.length - 1;

    if (isFinished && !loop) {
      if (hasFinished.current) return;

      hasFinished.current = true;
      onFinish?.();
      return;
    }

    const timeoutId = setTimeout(
      () =>
        setPlayback((previousPlayback) =>
          isFinished
            ? {
                inputValues: shuffleValues(previousPlayback.inputValues),
                frameIndex: 0,
              }
            : { ...previousPlayback, frameIndex: frameIndex + 1 },
        ),
      isFinished ? pauseMs : stepMs,
    );

    return () => clearTimeout(timeoutId);
  }, [frameIndex, frames.length, loop, onFinish, pauseMs, stepMs, paused]);

  if (!currentFrame) return null;

  const valueCount = currentFrame.values.length;
  const maxValue = Math.max(1, ...currentFrame.values);
  const occurrences = new Map<number, number>();

  const bars = currentFrame.values.map((value, index) => {
    const occurrence = occurrences.get(value) ?? 0;
    occurrences.set(value, occurrence + 1);

    const isSettled = currentFrame.settledIndices.includes(index);

    const barColor = isSettled
      ? "bg-[#A3FF12]"
      : currentFrame.activeIndices.includes(index)
        ? "bg-[#00D9F5]"
        : index === currentFrame.pivotIndex
          ? "bg-[#FFB547]"
          : "bg-[#3B4560]";

    return (
      <div
        key={`${value}-${occurrence}`}
        className="absolute inset-y-0 left-0 box-border flex items-end px-px transition-transform ease-in-out"
        style={{
          width: `${100 / valueCount}%`,
          transform: `translateX(${index * 100}%)`,
          transitionDuration: `${stepMs}ms`,
        }}
      >
        <div
          className={`w-full rounded-t-xs transition-colors ${barColor}`}
          style={{
            height: `${((value + 1) / (maxValue + 1)) * 100}%`,
            transitionDuration: `${stepMs}ms`,
          }}
        />
      </div>
    );
  });

  return <div className="relative w-full aspect-[3/1]">{bars}</div>;
}
