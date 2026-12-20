import type { GameOption } from "@/interfaces/game.interface";

export const GAMES = [
  {
    id: "sorting_showdown",
    name: "Sorting Showdown",
    description:
      "Back the sorting algorithm you think will finish first. Faster sorts pay more.",
  },
  {
    id: "binary_tree_search_time",
    name: "Fastest Time",
    description:
      "Pick the algorithm that finds the target node fastest on the same binary tree.",
  },
  {
    id: "binary_tree_search_lookups",
    name: "Fewest Lookups",
    description:
      "Pick the algorithm that reaches the target with the fewest node lookups.",
  },
] as const satisfies readonly GameOption[];
