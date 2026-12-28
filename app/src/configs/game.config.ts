import type { GameOption } from "@/interfaces/game.interface";

export const GAMES = [
  {
    id: "sorting_showdown",
    name: "Sorting Showdown",
    description:
      "Back the sorting algorithm you think will finish first. Long shots pay more.",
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
  {
    id: "maze_pathfinding_time",
    name: "Fastest Escape",
    description:
      "Pick the pathfinder that escapes the same maze in the least time.",
  },
  {
    id: "maze_pathfinding_steps",
    name: "Fewest Steps",
    description:
      "Pick the pathfinder that reaches the goal exploring the fewest cells.",
  },
] as const satisfies readonly GameOption[];

export const getGameName = (gameType: string) => {
  return GAMES.find((game) => game.id === gameType)?.name ?? "Algorithm Race";
};
