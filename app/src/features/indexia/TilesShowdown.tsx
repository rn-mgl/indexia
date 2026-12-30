"use client";

import TilesAnimation from "@/components/tiles/TilesAnimation";
import { TILES_ALGORITHM_OPTIONS } from "@/configs/tiles.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";

const RACE_MS = 12000;

const TilesShowdown = () => {
  const { results } = useGame();

  return (
    <Showdown
      options={TILES_ALGORITHM_OPTIONS}
      results={results?.game_type === "tiles_2048" ? results : null}
      highlight="smartest"
      noun="slider"
      description="Four bots. The same 2048 board. Back the one that scores the most before the moves run out. If two tie, the one that scored earlier wins."
      summary="Highest score wins"
      judgingMessage="Sliding tiles on the same board."
      raceMs={RACE_MS}
      renderAnimation={({ result, durationMs, onFinish }) => (
        <TilesAnimation frames={result.frames} durationMs={durationMs} onFinish={onFinish} />
      )}
    />
  );
};

export default TilesShowdown;
