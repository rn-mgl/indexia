import { FLEET_ALGORITHM_OPTIONS } from "@/configs/fleet.config";
import { MAZE_ALGORITHM_OPTIONS } from "@/configs/maze.config";
import { ROUTE_ALGORITHM_OPTIONS } from "@/configs/route.config";
import { SEARCH_ALGORITHM_OPTIONS } from "@/configs/search.config";
import { SNAKE_ALGORITHM_OPTIONS } from "@/configs/snake.config";
import { SORTING_ALGORITHM_OPTIONS } from "@/configs/sorting.config";
import { TILES_ALGORITHM_OPTIONS } from "@/configs/tiles.config";
import type {
  MazeToolId,
  Tool,
  VisualAlgorithm,
  VisualFamily,
  VisualFamilyInfo,
  VisualFilterOption,
} from "@/interfaces/visualization.interface";
import { describeAlgorithms } from "@/utils/visualization.util";

const HEAP_NOTE = "With a heap for the waiting line.";

export const VISUAL_ALGORITHMS: readonly VisualAlgorithm[] = [
  ...describeAlgorithms("sorting", SORTING_ALGORITHM_OPTIONS, {
    quick_sort: {
      description: "Splits the list around a pivot value, then sorts each side the same way.",
      average: "O(n log n)",
      worst: "O(n²)",
      memory: "O(log n)",
      note: "A list that is already sorted is its worst case, because the pivot is always the last value.",
    },
    insertion_sort: {
      description: "Takes one value at a time and slides it into place among the sorted ones.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(1)",
      note: "Only O(n) when the list is already sorted.",
    },
    double_selection_sort: {
      description: "Finds the smallest and largest value of each pass and moves them to the ends.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(1)",
    },
    comb_sort: {
      description: "Compares values that are far apart first, then closes the gap step by step.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(1)",
      note: "Close to O(n log n) on lists that are already in order.",
    },
  }),
  ...describeAlgorithms("search", SEARCH_ALGORITHM_OPTIONS.lookups, {
    dfs: {
      description: "Follows one branch of the tree to the bottom before trying the next one.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(h)",
      note: "h is the height of the tree.",
    },
    bfs: {
      description: "Checks the tree row by row, from the top down.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
    },
    greedy: {
      description: "Always visits the waiting node whose value is closest to the target.",
      average: "O(n log n)",
      worst: "O(n log n)",
      memory: "O(n)",
      note: HEAP_NOTE,
    },
    dijkstra: {
      description: "Always visits the waiting node that is cheapest to reach from the root.",
      average: "O(n log n)",
      worst: "O(n log n)",
      memory: "O(n)",
      note: HEAP_NOTE,
    },
  }),
  ...describeAlgorithms("maze", MAZE_ALGORITHM_OPTIONS.steps, {
    astar: {
      description: "Adds the steps walked to an estimate of the steps left and opens the lowest total.",
      average: "O(n log n)",
      worst: "O(n log n)",
      memory: "O(n)",
      note: `${HEAP_NOTE} Always finds a shortest path.`,
    },
    bidirectional_bfs: {
      description: "Spreads out from the start and the goal in turns until the two areas touch.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
    },
    dfs: {
      description: "Walks one way until it is stuck, then goes back to the last junction.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      note: "The path it finds is often not the shortest.",
    },
    greedy: {
      description: "Opens the cell that looks closest to the goal and ignores the steps already walked.",
      average: "O(n log n)",
      worst: "O(n log n)",
      memory: "O(n)",
      note: `${HEAP_NOTE} The path it finds is not always the shortest.`,
    },
  }),
  ...describeAlgorithms("snake", SNAKE_ALGORITHM_OPTIONS, {
    greedy: {
      description: "Turns toward the food every time and never checks if it can get out again.",
      average: "O(1)",
      worst: "O(1)",
      memory: "O(1)",
      per: "move",
    },
    bfs: {
      description: "Looks up the shortest open path to the food before every step.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "move",
    },
    flood_fill: {
      description: "Counts the open cells behind each turn and avoids areas too small for its body.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "move",
    },
    loop_rider: {
      description: "Follows a loop through every cell and takes shortcuts when they are safe.",
      average: "O(1)",
      worst: "O(1)",
      memory: "O(n)",
      per: "move",
      note: "The loop itself is worked out once, before the first move.",
    },
  }),
  ...describeAlgorithms("fleet", FLEET_ALGORITHM_OPTIONS, {
    hunt_target: {
      description: "Fires at random until it hits, then tries the cells around the hit.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "shot",
    },
    checkerboard: {
      description: "Only fires at every other cell, since every ship covers at least one of them.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "shot",
    },
    diagonal_sweep: {
      description: "Searches along spaced-out diagonals, then fills in the ones between.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "shot",
    },
    probability: {
      description: "Counts every way the ships could still fit and fires where most of them overlap.",
      average: "O(n·s)",
      worst: "O(n·s)",
      memory: "O(n·s)",
      per: "shot",
      note: "s is the combined length of the ships still afloat.",
    },
  }),
  ...describeAlgorithms("tiles", TILES_ALGORITHM_OPTIONS, {
    greedy_merge: {
      description: "Plays the move that scores the most points right now.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "move",
    },
    corner: {
      description: "Plays the move that keeps the biggest tiles lined up from one corner.",
      average: "O(n)",
      worst: "O(n)",
      memory: "O(n)",
      per: "move",
    },
    expectimax: {
      description: "Tries every place the next tile could land and averages its best replies.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(n)",
      per: "move",
      note: "For looking one tile ahead. Every extra tile multiplies the work by n.",
    },
    monte_carlo: {
      description: "Plays a few random games after each move and trusts the best average.",
      average: "O(g·m·n)",
      worst: "O(g·m·n)",
      memory: "O(n)",
      per: "move",
      note: "g is the number of random games and m the moves in each of them.",
    },
  }),
  ...describeAlgorithms("route", ROUTE_ALGORITHM_OPTIONS, {
    rubber_band: {
      description: "Loops around the outside of the map, then pulls the loop in to one city at a time.",
      average: "O(n³)",
      worst: "O(n³)",
      memory: "O(n)",
    },
    untangler: {
      description: "Starts with a tangled trip and keeps swapping the two roads that save the most.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(n)",
      per: "swap",
      note: "This method is known as 2-opt.",
    },
    farthest_insertion: {
      description: "Grows a loop by always adding the city that is farthest from it.",
      average: "O(n²)",
      worst: "O(n²)",
      memory: "O(n)",
    },
    savings: {
      description: "Starts with a return trip to every city, then joins the trips that save the most.",
      average: "O(n² log n)",
      worst: "O(n² log n)",
      memory: "O(n²)",
      note: "This method is known as Clarke-Wright.",
    },
  }),
];

export const findAlgorithm = (slug: string) => VISUAL_ALGORITHMS.find((algorithm) => algorithm.slug === slug);

export const VISUAL_FAMILIES: Record<VisualFamily, VisualFamilyInfo> = {
  sorting: {
    name: "Sorting",
    size: "n is the number of values.",
    legend: [
      { label: "Being compared", colorClassName: "bg-secondary" },
      { label: "Pivot", colorClassName: "bg-accent" },
      { label: "Final place", colorClassName: "bg-primary" },
    ],
  },
  search: {
    name: "Tree search",
    size: "n is the number of nodes.",
    legend: [
      { label: "Visiting", colorClassName: "bg-secondary" },
      { label: "Waiting", colorClassName: "bg-secondary/30" },
      { label: "Visited", colorClassName: "bg-primary/60" },
      { label: "Target", colorClassName: "bg-accent" },
    ],
  },
  maze: {
    name: "Maze pathfinding",
    size: "n is the number of open cells.",
    legend: [
      { label: "Current", colorClassName: "bg-secondary" },
      { label: "Waiting", colorClassName: "bg-secondary/40" },
      { label: "Explored", colorClassName: "bg-primary/25" },
      { label: "Path", colorClassName: "bg-primary/70" },
      { label: "Goal", colorClassName: "bg-accent" },
    ],
  },
  snake: {
    name: "Snake",
    size: "n is the number of cells on the board.",
    legend: [
      { label: "Head", colorClassName: "bg-secondary" },
      { label: "Body", colorClassName: "bg-primary" },
      { label: "Food", colorClassName: "bg-accent" },
    ],
  },
  fleet: {
    name: "Battleship",
    size: "n is the number of cells on the board.",
    legend: [
      { label: "Hidden ship", colorClassName: "bg-muted" },
      { label: "Hit", colorClassName: "bg-accent" },
      { label: "Sunk", colorClassName: "bg-danger" },
      { label: "Miss", colorClassName: "bg-text/40" },
    ],
  },
  tiles: { name: "2048", size: "n is the number of cells on the board.", legend: [] },
  route: {
    name: "Route planning",
    size: "n is the number of cities.",
    legend: [
      { label: "New road", colorClassName: "bg-secondary" },
      { label: "Road", colorClassName: "bg-primary" },
      { label: "Home", colorClassName: "bg-accent" },
    ],
  },
};

export const VISUAL_FILTERS: readonly VisualFilterOption[] = [
  { id: "all", name: "All" },
  ...(Object.keys(VISUAL_FAMILIES) as VisualFamily[]).map((id) => ({ id, name: VISUAL_FAMILIES[id].name })),
];

export const VISUALIZATION_PATH = "/indexia/visualization";

export const GRID_LABEL_SPACE = 0.7;

export const TREE_X_SCALE = 3;

export const TREE_Y_SCALE = 1.3;

export const BARS_WIDTH = 300;

export const BARS_HEIGHT = 120;

export const BARS_LABEL_SPACE = 14;

export const MAZE_TOOLS = [
  { id: "wall", label: "Walls" },
  { id: "start", label: "Start" },
  { id: "goal", label: "Goal" },
] as const satisfies readonly Tool<MazeToolId>[];
