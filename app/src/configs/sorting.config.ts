import type { AlgorithmOption } from "@/interfaces/game.interface";
import type { SortingAlgorithmId } from "@/interfaces/sorting.interface";

// Display only. Keep in sync with the server's SORTING_ALGORITHM_MULTIPLIERS,
// which decides payouts.
export const SORTING_ALGORITHM_OPTIONS = [
  {
    id: "quick_sort",
    label: "Quick Sort",
    description: "O(n log n)",
    multiplier: 19,
  },
  {
    id: "insertion_sort",
    label: "Insertion Sort",
    description: "O(n²)",
    multiplier: 3.9,
  },
  {
    id: "double_selection_sort",
    label: "Double Selection",
    description: "O(n²)",
    multiplier: 3,
  },
  {
    id: "comb_sort",
    label: "Comb Sort",
    description: "O(n²)",
    multiplier: 2,
  },
] as const satisfies readonly AlgorithmOption<SortingAlgorithmId>[];
