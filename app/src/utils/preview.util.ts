import type { SearchTreeNode } from "@/interfaces/search.interface";

export const createPreviewNode = (id: string, left_id: string | null = null, right_id: string | null = null): SearchTreeNode => ({
  id,
  value: 0,
  left_id,
  right_id,
  weight_left: 1,
  weight_right: 1,
});

// # wall, . unexplored, + explored, * path, @ current cell, S start, G goal.
export const parsePreviewMaze = (lines: readonly string[]) => {
  const cells = lines.join("");
  const indicesOf = (symbols: string) => [...cells].flatMap((cell, index) => (symbols.includes(cell) ? [index] : []));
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
