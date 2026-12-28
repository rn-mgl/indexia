"use client";

import SortingAnimation from "@/components/sorting/SortingAnimation";
import { SORTING_ALGORITHM_OPTIONS } from "@/configs/sorting.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";
import { formatDuration } from "@/utils/round.util";

const SortShowdown = () => {
  const { results } = useGame();

  return (
    <Showdown
      options={SORTING_ALGORITHM_OPTIONS}
      results={results?.game_type === "sorting_showdown" ? results : null}
      highlight="fastest"
      noun="sort"
      description="Four algorithms. One shuffled array. Back the one you think finishes first."
      summary="First to a fully sorted array wins"
      judgingMessage="Timing every algorithm against the same array."
      getMetric={(result) => result.duration_ms}
      formatMetric={(result) => formatDuration(result.duration_ms)}
      renderAnimation={({ result, durationMs, isWinner, onFinish }) => (
        <SortingAnimation
          frames={result.frames}
          durationMs={durationMs}
          onFinish={onFinish}
          doneColorClassName={isWinner ? "bg-accent" : "bg-primary"}
        />
      )}
    />
  );
};

export default SortShowdown;
