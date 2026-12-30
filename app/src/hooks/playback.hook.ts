import React from "react";
import { PLAYBACK_TICK_MS } from "@/configs/playback.config";
import type { PlaybackOptions } from "@/interfaces/playback.interface";

// Plays the frames once. The frame comes from elapsed time, so every replay
// ends exactly on schedule however many frames it has.
export const useFramePlayback = <Frame>(options: PlaybackOptions<Frame>) => {
  const { frames, durationMs, onFinish } = options;
  const [playback, setPlayback] = React.useState({ frames, index: 0 });

  const lastIndex = frames.length - 1;
  const frameIndex = playback.frames === frames ? playback.index : 0;

  const handleFinish = React.useEffectEvent(() => onFinish?.());

  React.useEffect(() => {
    if (!durationMs) return;

    const startedAt = performance.now();

    const interval = setInterval(() => {
      const progress = Math.min(1, (performance.now() - startedAt) / durationMs);
      setPlayback({ frames, index: Math.floor(progress * lastIndex) });

      if (progress < 1) return;

      clearInterval(interval);
      handleFinish();
    }, PLAYBACK_TICK_MS);

    return () => clearInterval(interval);
  }, [durationMs, frames, lastIndex]);

  return { frame: frames[frameIndex], isLastFrame: frameIndex === lastIndex };
};
