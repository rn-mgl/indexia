"use client";

import FleetAnimation from "@/components/fleet/FleetAnimation";
import { FLEET_ALGORITHM_OPTIONS } from "@/configs/fleet.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";

const RACE_MS = 8000;

const FleetShowdown = () => {
  const { results } = useGame();

  return (
    <Showdown
      options={FLEET_ALGORITHM_OPTIONS}
      results={results?.game_type === "sink_the_fleet" ? results : null}
      highlight="sharpest"
      noun="gunner"
      description="Four gunners. One hidden fleet. Back the one that sinks every ship in the fewest shots. If two tie, the one with the earlier hits wins."
      summary="Fewest shots wins"
      judgingMessage="Firing at the same hidden fleet."
      raceMs={RACE_MS}
      renderAnimation={({ input, result, durationMs, onFinish }) => (
        <FleetAnimation cols={input.cols} rows={input.rows} ships={input.ships} frames={result.frames} durationMs={durationMs} onFinish={onFinish} />
      )}
    />
  );
};

export default FleetShowdown;
