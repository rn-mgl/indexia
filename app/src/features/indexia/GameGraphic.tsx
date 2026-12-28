import React from "react";
import MazeAnimation from "@/components/maze/MazeAnimation";
import SearchAnimation from "@/components/search/SearchAnimation";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import type { SearchFrame, SearchTreeNode } from "@/interfaces/search.interface";
import type { SortFrame } from "@/interfaces/sorting.interface";
import { START_VALUES } from "@/utils/sorting.util";

// Lobby previews. Time games show a race in progress next to a stopwatch; count
// games show a finished search next to the number it is judged on.

const SORTING_FRAMES: readonly SortFrame[] = [
  { values: START_VALUES, activeIndices: [], pivotIndex: null, settledIndices: [] },
];

const node = (id: string, left_id: string | null = null, right_id: string | null = null): SearchTreeNode => ({
  id,
  value: 0,
  left_id,
  right_id,
  weight_left: 1,
  weight_right: 1,
});

const TIME_TREE: readonly SearchTreeNode[] = [
  node("n1", "n2", "n3"),
  node("n2", "n4", "n5"),
  node("n3", "n6", "n7"),
  node("n4"),
  node("n5", "n8", "n9"),
  node("n6"),
  node("n7", "n10", "n11"),
  node("n8"),
  node("n9"),
  node("n10"),
  node("n11"),
];

const TIME_TREE_FRAMES: readonly SearchFrame[] = [
  { current_id: "n7", frontier_ids: ["n2", "n6", "n10", "n11"], visited_ids: ["n1", "n3", "n7"], path_ids: ["n1", "n3", "n7"], found: false },
];

const LOOKUPS_TREE: readonly SearchTreeNode[] = [
  node("n1", "n2", "n3"),
  node("n2", "n4", "n5"),
  node("n3", "n6", "n7"),
  node("n4"),
  node("n5"),
  node("n6"),
  node("n7"),
];

const LOOKUPS_TREE_FRAMES: readonly SearchFrame[] = [
  { current_id: "n6", frontier_ids: ["n4", "n5", "n7"], visited_ids: ["n1", "n2", "n3", "n6"], path_ids: ["n1", "n3", "n6"], found: true },
];

// # wall, . unexplored, + explored, * path, @ current cell, S start, G goal.
const parsePreviewMaze = (lines: readonly string[]) => {
  const cells = lines.join("");
  const indicesOf = (symbols: string) =>
    [...cells].flatMap((cell, index) => (symbols.includes(cell) ? [index] : []));
  const current = cells.indexOf("@");
  const found = current === -1;

  return {
    cols: lines[0].length,
    rows: lines.length,
    walls: indicesOf("#"),
    startIndex: cells.indexOf("S"),
    goalIndex: cells.indexOf("G"),
    frames: [
      {
        current_index: found ? null : current,
        frontier_indices: [],
        visited_indices: indicesOf(found ? "+*SG" : "+*S@"),
        path_indices: indicesOf(found ? "*SG" : "*S@"),
        found,
      },
    ],
  };
};

const TIME_MAZE = parsePreviewMaze([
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

const STEPS_MAZE = parsePreviewMaze([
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

const Badge = (props: React.PropsWithChildren<{ label: string }>) => (
  <div className="absolute left-0 top-0 flex flex-col items-center py-1 font-mono text-accent">
    {props.children}
    <span className="text-xs text-text/50">{props.label}</span>
  </div>
);

const Stopwatch = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="14" r="8" />
    <path d="M12 14l3-4M12 6V3M9 3h6M18.5 7.5L20 6" />
  </svg>
);

const Count = (props: { value: number }) => <span className="text-xl font-bold leading-6">{props.value}</span>;

const GameGraphic = (props: { gameId: string }) => {
  switch (props.gameId) {
    case "sorting_showdown":
      return <SortingAnimation frames={SORTING_FRAMES} />;
    case "binary_tree_search_time":
      return (
        <div className="relative">
          <SearchAnimation tree={TIME_TREE} rootId="n1" targetId="n10" frames={TIME_TREE_FRAMES} showValues={false} />
          <Badge label="time"><Stopwatch /></Badge>
        </div>
      );
    case "binary_tree_search_lookups":
      return (
        <div className="relative">
          <SearchAnimation tree={LOOKUPS_TREE} rootId="n1" targetId="n6" frames={LOOKUPS_TREE_FRAMES} showValues={false} />
          <Badge label="lookups"><Count value={LOOKUPS_TREE_FRAMES[0].visited_ids.length} /></Badge>
        </div>
      );
    case "maze_pathfinding_time":
      return (
        <div className="relative">
          <MazeAnimation {...TIME_MAZE} className="aspect-3/1" />
          <Badge label="time"><Stopwatch /></Badge>
        </div>
      );
    case "maze_pathfinding_steps":
      return (
        <div className="relative">
          <MazeAnimation {...STEPS_MAZE} className="aspect-3/1" />
          <Badge label="cells"><Count value={STEPS_MAZE.frames[0].visited_indices.length} /></Badge>
        </div>
      );
    default:
      return null;
  }
};

export default GameGraphic;
