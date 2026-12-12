import type { SortingAlgorithmOption } from "@/src/interfaces/sorting.interface";

// Shared display metadata so every sorting surface stays in sync.
export const SORTING_ALGORITHM_OPTIONS = [
  {
    id: "quick_sort",
    label: "Quick Sort",
    complexity: "O(n log n)",
    multiplier: 1.6,
  },
  {
    id: "insertion_sort",
    label: "Insertion Sort",
    complexity: "O(n²)",
    multiplier: 3.2,
  },
  {
    id: "selection_sort",
    label: "Selection Sort",
    complexity: "O(n²)",
    multiplier: 4.5,
  },
  {
    id: "bubble_sort",
    label: "Bubble Sort",
    complexity: "O(n²)",
    multiplier: 6.0,
  },
] as const satisfies readonly SortingAlgorithmOption[];
