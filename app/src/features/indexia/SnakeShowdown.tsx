"use client";

import SnakeAnimation from "@/components/snake/SnakeAnimation";
import { SNAKE_ALGORITHM_OPTIONS } from "@/configs/snake.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";

const RACE_MS = 10000;

const SnakeShowdown = () => {
  const { results } = useGame();

  return (
    <Showdown
      options={SNAKE_ALGORITHM_OPTIONS}
      results={results?.game_type === "snake_pit" ? results : null}
      highlight="hungriest"
      noun="snake"
      description="Four snakes. The same food. Back the one that grows the longest. If two tie, the one that got there first wins."
      summary="Longest snake wins"
      judgingMessage="Letting the snakes loose."
      raceMs={RACE_MS}
      renderAnimation={({ input, result, durationMs, onFinish }) => (
        <SnakeAnimation cols={input.cols} rows={input.rows} frames={result.frames} durationMs={durationMs} onFinish={onFinish} />
      )}
    />
  );
};

export default SnakeShowdown;
