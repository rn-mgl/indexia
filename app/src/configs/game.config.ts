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
  {
    id: "snake_pit",
    name: "Snake Pit",
    description:
      "Four snakes chase the same food. Pick the one that grows the longest.",
  },
  {
    id: "sink_the_fleet",
    name: "Sink the Fleet",
    description:
      "Pick the gunner that sinks the hidden fleet in the fewest shots.",
  },
  {
    id: "tiles_2048",
    name: "2048 Rush",
    description:
      "Pick the bot that scores the most in a short game of 2048.",
  },
  {
    id: "road_trip",
    name: "Road Trip",
    description:
      "Pick the planner that finds the shortest loop through every city.",
  },
] as const satisfies readonly GameOption[];

export const getGameName = (gameType: string) => {
  return GAMES.find((game) => game.id === gameType)?.name ?? "Algorithm Race";
};
