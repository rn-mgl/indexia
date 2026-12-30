import React from "react";

// Long enough to read a step at normal speed.
const STEP_MS = 2000;

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest("input, textarea, select") !== null;

// Manual by default: nothing moves until the player asks for the next step.
export const useStepPlayer = (stepCount: number) => {
  const [index, setIndex] = React.useState(0);
  const [wantsToPlay, setWantsToPlay] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);

  const lastIndex = stepCount - 1;
  const isPlaying = wantsToPlay && index < lastIndex;

  // Moving by hand always takes over from auto play.
  const goTo = (next: number) => {
    setWantsToPlay(false);
    setIndex(Math.min(Math.max(next, 0), lastIndex));
  };

  const togglePlay = () => {
    if (index === lastIndex) setIndex(0);
    setWantsToPlay(!isPlaying);
  };

  React.useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => setIndex((current) => Math.min(current + 1, lastIndex)), STEP_MS / speed);

    return () => clearInterval(interval);
  }, [isPlaying, lastIndex, speed]);

  const handleKey = React.useEffectEvent((event: KeyboardEvent) => {
    if (isTyping(event.target) || event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === "ArrowRight") goTo(index + 1);
    if (event.key === "ArrowLeft") goTo(index - 1);
  });

  React.useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener("keydown", listener);

    return () => window.removeEventListener("keydown", listener);
  }, []);

  return { index, lastIndex, isPlaying, speed, goTo, togglePlay, setSpeed };
};
