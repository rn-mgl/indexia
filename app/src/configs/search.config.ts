import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { SearchAlgorithmId, SearchMetric } from "@/interfaces/search.interface";

// Display only. Keep in sync with the server's SEARCH_ALGORITHM_MULTIPLIERS,
// which decides payouts.
const SEARCH_ALGORITHMS = [
  { id: "dfs", label: "DFS", description: "Depth-first", multipliers: { time: 1.7, lookups: 2.2 } },
  { id: "bfs", label: "BFS", description: "Breadth-first", multipliers: { time: 2.4, lookups: 10 } },
  { id: "greedy", label: "Greedy", description: "Heuristic-first", multipliers: { time: 15, lookups: 2.4 } },
  { id: "dijkstra", label: "Dijkstra", description: "Lowest-cost path", multipliers: { time: 20, lookups: 6.3 } },
] as const satisfies readonly (Omit<AlgorithmOption<SearchAlgorithmId>, "multiplier"> & {
  multipliers: Record<SearchMetric, number>;
})[];

export const SEARCH_ALGORITHM_OPTIONS: Record<SearchMetric, readonly AlgorithmOption<SearchAlgorithmId>[]> = {
  time: SEARCH_ALGORITHMS.map(({ multipliers, ...option }) => ({ ...option, multiplier: multipliers.time })),
  lookups: SEARCH_ALGORITHMS.map(({ multipliers, ...option }) => ({ ...option, multiplier: multipliers.lookups })),
};
