import type { PlaybackOptions } from "@/interfaces/playback.interface";

export type MazeAlgorithmId = "astar" | "bidirectional_bfs" | "dfs" | "greedy";

export type MazeMetric = "time" | "steps";

export interface MazeRoundInput {
  readonly cols: number;
  readonly rows: number;
  readonly walls: readonly number[];
  readonly start_index: number;
  readonly goal_index: number;
  readonly algorithms: readonly MazeAlgorithmId[];
  readonly metric: MazeMetric;
}

export interface MazeFrame {
  readonly current_index: number | null;
  readonly frontier_indices: readonly number[];
  readonly visited_indices: readonly number[];
  readonly path_indices: readonly number[];
  readonly found: boolean;
}

export interface MazeAlgorithmResult {
  readonly algorithm: MazeAlgorithmId;
  readonly duration_ms: number;
  readonly visited_count: number;
  readonly path_length: number;
  readonly frames: readonly MazeFrame[];
}

export interface MazeJudgeResult {
  readonly game_type: "maze_pathfinding_time" | "maze_pathfinding_steps";
  readonly input: MazeRoundInput;
  readonly algorithms: readonly MazeAlgorithmResult[];
  readonly winner: MazeAlgorithmId;
  readonly settled_at?: string;
}

export interface MazeAnimationProps extends PlaybackOptions<MazeFrame> {
  cols: number;
  rows: number;
  walls: readonly number[];
  startIndex: number;
  goalIndex: number;
  doneColorClassName?: string;
  className?: string;
}
