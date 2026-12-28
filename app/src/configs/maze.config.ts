import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { MazeAlgorithmId, MazeMetric } from "@/interfaces/maze.interface";

// Display only. Keep in sync with the server's MAZE_ALGORITHM_MULTIPLIERS,
// which decides payouts.
const MAZE_ALGORITHMS = [
  { id: "astar", label: "A*", description: "Distance + heuristic", multipliers: { time: 4.9, steps: 3.7 } },
  { id: "bidirectional_bfs", label: "Two-Way BFS", description: "Searches from both ends", multipliers: { time: 3.8, steps: 25 } },
  { id: "dfs", label: "DFS", description: "Depth-first", multipliers: { time: 2.5, steps: 2.8 } },
  { id: "greedy", label: "Greedy", description: "Heuristic only", multipliers: { time: 3.6, steps: 2.1 } },
] as const satisfies readonly (Omit<AlgorithmOption<MazeAlgorithmId>, "multiplier"> & {
  multipliers: Record<MazeMetric, number>;
})[];

export const MAZE_ALGORITHM_OPTIONS: Record<MazeMetric, readonly AlgorithmOption<MazeAlgorithmId>[]> = {
  time: MAZE_ALGORITHMS.map(({ multipliers, ...option }) => ({ ...option, multiplier: multipliers.time })),
  steps: MAZE_ALGORITHMS.map(({ multipliers, ...option }) => ({ ...option, multiplier: multipliers.steps })),
};
