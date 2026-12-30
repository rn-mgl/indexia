import type { PlaybackOptions } from "@/interfaces/playback.interface";
import type { ScoreAlgorithmResult } from "@/interfaces/score.interface";

export type TilesAlgorithmId = "greedy_merge" | "corner" | "expectimax" | "monte_carlo";

// 16 cells, row by row. Zero is an empty cell.
export type TilesBoard = readonly number[];

export interface TilesRoundInput {
  readonly board: TilesBoard;
  readonly seed: number;
  readonly max_moves: number;
  readonly algorithms: readonly TilesAlgorithmId[];
}

export interface TilesFrame {
  readonly board: TilesBoard;
  readonly score: number;
  readonly spawned_index: number | null;
}

export interface TilesJudgeResult {
  readonly game_type: "tiles_2048";
  readonly input: TilesRoundInput;
  readonly algorithms: readonly ScoreAlgorithmResult<TilesAlgorithmId, TilesFrame>[];
  readonly winner: TilesAlgorithmId;
  readonly settled_at?: string;
}

export interface TilesAnimationProps extends PlaybackOptions<TilesFrame> {
  showStats?: boolean;
  className?: string;
}
