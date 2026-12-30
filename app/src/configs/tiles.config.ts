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

export const TILES_RACE_MS = 12000;

export const TILES_BOARD_SIZE = 4;

// From the 2 tile upwards. Tiles past the end keep the last color.
export const TILE_COLORS = [
  { tile: "fill-muted/60", text: "fill-text" },
  { tile: "fill-muted", text: "fill-text" },
  { tile: "fill-secondary/40", text: "fill-text" },
  { tile: "fill-secondary/70", text: "fill-background" },
  { tile: "fill-secondary", text: "fill-background" },
  { tile: "fill-primary/70", text: "fill-background" },
  { tile: "fill-primary", text: "fill-background" },
  { tile: "fill-accent", text: "fill-background" },
  { tile: "fill-danger", text: "fill-background" },
];
