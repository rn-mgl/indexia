import type { PlaybackOptions } from "@/interfaces/playback.interface";

export type SearchAlgorithmId = "dfs" | "bfs" | "greedy" | "dijkstra";

export type SearchMetric = "time" | "lookups";

export interface SearchTreeNode {
  readonly id: string;
  readonly value: number;
  readonly left_id: string | null;
  readonly right_id: string | null;
  readonly weight_left: number;
  readonly weight_right: number;
}

export interface SearchRoundInput {
  readonly tree: readonly SearchTreeNode[];
  readonly root_id: string;
  readonly target_id: string;
  readonly algorithms: readonly SearchAlgorithmId[];
  readonly metric: SearchMetric;
}

export interface SearchFrame {
  readonly current_id: string | null;
  readonly frontier_ids: readonly string[];
  readonly visited_ids: readonly string[];
  readonly path_ids: readonly string[];
  readonly found: boolean;
}

export interface SearchAlgorithmResult {
  readonly algorithm: SearchAlgorithmId;
  readonly duration_ms: number;
  readonly visited_count: number;
  readonly path_length: number;
  readonly frames: readonly SearchFrame[];
}

export interface SearchJudgeResult {
  readonly game_type: "binary_tree_search_time" | "binary_tree_search_lookups";
  readonly input: SearchRoundInput;
  readonly algorithms: readonly SearchAlgorithmResult[];
  readonly winner: SearchAlgorithmId;
  readonly settled_at?: string;
}

export interface SearchAnimationProps extends PlaybackOptions<SearchFrame> {
  tree: readonly SearchTreeNode[];
  rootId: string;
  targetId: string;
  doneColorClassName?: string;
  showValues?: boolean;
}

export interface PositionedNode extends SearchTreeNode {
  x: number;
  y: number;
}
