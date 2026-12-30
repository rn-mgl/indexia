import { SORTING_START_VALUES } from "@/configs/sorting.config";
import type { FleetFrame } from "@/interfaces/fleet.interface";
import type { RouteCity, RouteFrame } from "@/interfaces/route.interface";
import type { SearchFrame, SearchTreeNode } from "@/interfaces/search.interface";
import type { SnakeFrame } from "@/interfaces/snake.interface";
import type { SortFrame } from "@/interfaces/sorting.interface";
import type { TilesFrame } from "@/interfaces/tiles.interface";
import { createPreviewNode, parsePreviewMaze } from "@/utils/preview.util";

// Lobby previews. Time games show a race in progress next to a stopwatch; count
// games show a finished search next to the number it is judged on. Score games
// show a moment from the middle of play.
export const PREVIEW_SORTING_FRAMES: readonly SortFrame[] = [
  { values: SORTING_START_VALUES, activeIndices: [], pivotIndex: null, settledIndices: [] },
];

export const PREVIEW_TIME_TREE: readonly SearchTreeNode[] = [
  createPreviewNode("n1", "n2", "n3"),
  createPreviewNode("n2", "n4", "n5"),
  createPreviewNode("n3", "n6", "n7"),
  createPreviewNode("n4"),
  createPreviewNode("n5", "n8", "n9"),
  createPreviewNode("n6"),
  createPreviewNode("n7", "n10", "n11"),
  createPreviewNode("n8"),
  createPreviewNode("n9"),
  createPreviewNode("n10"),
  createPreviewNode("n11"),
];

export const PREVIEW_TIME_TREE_FRAMES: readonly SearchFrame[] = [
  { current_id: "n7", frontier_ids: ["n2", "n6", "n10", "n11"], visited_ids: ["n1", "n3", "n7"], path_ids: ["n1", "n3", "n7"], found: false },
];

export const PREVIEW_LOOKUPS_TREE: readonly SearchTreeNode[] = [
  createPreviewNode("n1", "n2", "n3"),
  createPreviewNode("n2", "n4", "n5"),
  createPreviewNode("n3", "n6", "n7"),
  createPreviewNode("n4"),
  createPreviewNode("n5"),
  createPreviewNode("n6"),
  createPreviewNode("n7"),
];

export const PREVIEW_LOOKUPS_TREE_FRAMES: readonly SearchFrame[] = [
  { current_id: "n6", frontier_ids: ["n4", "n5", "n7"], visited_ids: ["n1", "n2", "n3", "n6"], path_ids: ["n1", "n3", "n6"], found: true },
];

export const PREVIEW_TIME_MAZE = parsePreviewMaze([
  "###################",
  "#*********#G......#",
  "#*#+#####*#####.#.#",
  "#*++#***#****@#...#",
  "#*###*#*###.#.#.#.#",
  "#*****#*#...#.#.#.#",
  "#+#####*#.###.###.#",
  "#+++#S**#.........#",
  "###################",
]);

export const PREVIEW_STEPS_MAZE = parsePreviewMaze([
  "###################",
  "#G**#++++++.#.....#",
  "#.#*###+###.#.###.#",
  "#.#***#+#++...#...#",
  "#.###*#+#+#####.###",
  "#....*********#.#.#",
  "#.#######.###*#.#.#",
  "#...........#S#...#",
  "###################",
]);

export const PREVIEW_SNAKE_FRAMES: readonly SnakeFrame[] = [
  { body_indices: [38, 37, 36, 50, 64, 63, 62, 48, 34, 20, 19, 18, 17, 31, 45, 44], food_index: 26, alive: true },
];

export const PREVIEW_FLEET_SHIPS = [
  [18, 19, 20, 21, 22],
  [42, 58, 74, 90],
  [98, 99, 100],
  [28, 44, 60],
  [109, 110],
];

export const PREVIEW_FLEET_FRAMES: readonly FleetFrame[] = [
  {
    last_index: 58,
    miss_indices: [4, 10, 24, 36, 40, 49, 54, 57, 66, 70, 78, 84, 88, 94, 104, 114, 121],
    hit_indices: [42, 58],
    sunk_indices: [18, 19, 20, 21, 22, 109, 110],
  },
];

export const PREVIEW_TILES_FRAMES: readonly TilesFrame[] = [
  { board: [0, 0, 2, 0, 4, 2, 8, 2, 16, 32, 16, 4, 256, 128, 64, 8], score: 0, spawned_index: null },
];

export const PREVIEW_ROUTE_CITIES: readonly RouteCity[] = [
  { x: 12, y: 28 },
  { x: 20, y: 10 },
  { x: 36, y: 16 },
  { x: 50, y: 6 },
  { x: 66, y: 14 },
  { x: 84, y: 8 },
  { x: 90, y: 26 },
  { x: 76, y: 32 },
  { x: 82, y: 44 },
  { x: 58, y: 40 },
  { x: 46, y: 28 },
  { x: 30, y: 42 },
];

export const PREVIEW_ROUTE_FRAMES: readonly RouteFrame[] = [
  { edges: PREVIEW_ROUTE_CITIES.map((_, city) => [city, (city + 1) % PREVIEW_ROUTE_CITIES.length] as const), distance: 0 },
];
