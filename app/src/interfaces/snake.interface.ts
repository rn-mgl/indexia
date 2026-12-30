import type { PlaybackOptions } from "@/interfaces/playback.interface";
import type { ScoreAlgorithmResult } from "@/interfaces/score.interface";

export type SnakeAlgorithmId = "greedy" | "bfs" | "flood_fill" | "loop_rider";

export interface SnakeRoundInput {
  readonly cols: number;
  readonly rows: number;
  // Head first.
  readonly body: readonly number[];
  readonly seed: number;
  readonly max_steps: number;
  readonly algorithms: readonly SnakeAlgorithmId[];
}

export interface SnakeFrame {
  readonly body_indices: readonly number[];
  // Null once the snake fills the board.
  readonly food_index: number | null;
  readonly alive: boolean;
}

export interface SnakeJudgeResult {
  readonly game_type: "snake_pit";
  readonly input: SnakeRoundInput;
  readonly algorithms: readonly ScoreAlgorithmResult<SnakeAlgorithmId, SnakeFrame>[];
  readonly winner: SnakeAlgorithmId;
  readonly settled_at?: string;
}

export interface SnakeAnimationProps extends PlaybackOptions<SnakeFrame> {
  cols: number;
  rows: number;
  showStats?: boolean;
  className?: string;
}
