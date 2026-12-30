import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { SnakeAlgorithmId } from "@/interfaces/snake.interface";

// Display only. Keep in sync with the server's SNAKE_ALGORITHM_MULTIPLIERS,
// which decides payouts.
export const SNAKE_ALGORITHM_OPTIONS = [
  { id: "greedy", label: "Greedy", description: "Straight at the food", multiplier: 16 },
  { id: "bfs", label: "Pathfinder", description: "Shortest path (BFS)", multiplier: 2.7 },
  { id: "flood_fill", label: "Space Keeper", description: "Checks for room (flood fill)", multiplier: 2.3 },
  { id: "loop_rider", label: "Loop Rider", description: "Safe loop with shortcuts", multiplier: 4 },
] as const satisfies readonly AlgorithmOption<SnakeAlgorithmId>[];

export const SNAKE_RACE_MS = 10000;
