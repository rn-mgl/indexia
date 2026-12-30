"use client";

import RouteAnimation from "@/components/route/RouteAnimation";
import { ROUTE_ALGORITHM_OPTIONS } from "@/configs/route.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";

const RACE_MS = 6000;

const RouteShowdown = () => {
  const { results } = useGame();

  return (
    <Showdown
      options={ROUTE_ALGORITHM_OPTIONS}
      results={results?.game_type === "road_trip" ? results : null}
      highlight="shortest"
      noun="road trip"
      description="Four planners. One map. Back the one that finds the shortest loop through every city. If two tie, the one that compared fewer distances wins."
      summary="Shortest trip wins"
      judgingMessage="Planning a trip on the same map."
      raceMs={RACE_MS}
      renderAnimation={({ input, result, durationMs, onFinish }) => (
        <RouteAnimation cities={input.cities} frames={result.frames} durationMs={durationMs} onFinish={onFinish} />
      )}
    />
  );
};

export default RouteShowdown;
