import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { RouteAlgorithmId } from "@/interfaces/route.interface";

// Display only. Keep in sync with the server's ROUTE_ALGORITHM_MULTIPLIERS,
// which decides payouts.
export const ROUTE_ALGORITHM_OPTIONS = [
  { id: "rubber_band", label: "Rubber Band", description: "Shrinks around the cities", multiplier: 2 },
  { id: "untangler", label: "Untangler", description: "Uncrosses roads (2-opt)", multiplier: 4.7 },
  { id: "farthest_insertion", label: "Farthest First", description: "Adds the farthest city", multiplier: 3.8 },
  { id: "savings", label: "Savings", description: "Merges return trips", multiplier: 8.2 },
] as const satisfies readonly AlgorithmOption<RouteAlgorithmId>[];

export const ROUTE_RACE_MS = 6000;

export const ROUTE_MAP_WIDTH = 100;

export const ROUTE_MAP_HEIGHT = 50;
