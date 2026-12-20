import type { SearchAlgorithmId } from "@/interfaces/search.interface";

export interface SearchAlgorithmOption {
  id: SearchAlgorithmId;
  label: string;
  description: string;
  multiplier: number;
}

export const SEARCH_ALGORITHM_OPTIONS = [
  { id: "dfs", label: "DFS", description: "Depth-first", multiplier: 3.2 },
  { id: "bfs", label: "BFS", description: "Breadth-first", multiplier: 2.8 },
  { id: "greedy", label: "Greedy", description: "Heuristic-first", multiplier: 2.4 },
  { id: "dijkstra", label: "Dijkstra", description: "Lowest-cost path", multiplier: 3.6 },
] as const satisfies readonly SearchAlgorithmOption[];

export const getSearchAlgorithmOption = (id: string | null) => {
  return SEARCH_ALGORITHM_OPTIONS.find((option) => option.id === id) ?? null;
};
