import { FLEET_ALGORITHM_OPTIONS } from "@/configs/fleet.config";
import { GAMES } from "@/configs/game.config";
import { MAZE_ALGORITHM_OPTIONS } from "@/configs/maze.config";
import { ROUTE_ALGORITHM_OPTIONS } from "@/configs/route.config";
import { SEARCH_ALGORITHM_OPTIONS } from "@/configs/search.config";
import { SNAKE_ALGORITHM_OPTIONS } from "@/configs/snake.config";
import { SORTING_ALGORITHM_OPTIONS } from "@/configs/sorting.config";
import { TILES_ALGORITHM_OPTIONS } from "@/configs/tiles.config";

export const MULTIPLIERS = [
  ...SORTING_ALGORITHM_OPTIONS,
  ...Object.values(SEARCH_ALGORITHM_OPTIONS).flat(),
  ...Object.values(MAZE_ALGORITHM_OPTIONS).flat(),
  ...SNAKE_ALGORITHM_OPTIONS,
  ...FLEET_ALGORITHM_OPTIONS,
  ...TILES_ALGORITHM_OPTIONS,
  ...ROUTE_ALGORITHM_OPTIONS,
].map((option) => option.multiplier);

export const LANDING_STATS = [
  { label: "per round", value: "5 min" },
  { label: "game modes", value: GAMES.length },
  { label: "top payout", value: `${Math.max(...MULTIPLIERS)}×` },
];
