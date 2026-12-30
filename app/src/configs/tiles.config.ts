import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { TilesAlgorithmId } from "@/interfaces/tiles.interface";

// Display only. Keep in sync with the server's TILES_ALGORITHM_MULTIPLIERS,
// which decides payouts.
export const TILES_ALGORITHM_OPTIONS = [
  { id: "greedy_merge", label: "Greedy", description: "Most points right now", multiplier: 21 },
  { id: "corner", label: "Corner", description: "Big tiles in one corner", multiplier: 11 },
  { id: "expectimax", label: "Expectimax", description: "Weighs every next tile", multiplier: 1.8 },
  { id: "monte_carlo", label: "Monte Carlo", description: "Tries random games", multiplier: 2.3 },
] as const satisfies readonly AlgorithmOption<TilesAlgorithmId>[];
