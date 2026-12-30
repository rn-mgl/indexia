import type { PlaybackOptions } from "@/interfaces/playback.interface";
import type { ScoreAlgorithmResult } from "@/interfaces/score.interface";

export type FleetAlgorithmId = "hunt_target" | "checkerboard" | "diagonal_sweep" | "probability";

export interface FleetRoundInput {
  readonly cols: number;
  readonly rows: number;
  readonly ships: readonly (readonly number[])[];
  readonly seed: number;
  readonly algorithms: readonly FleetAlgorithmId[];
}

export interface FleetFrame {
  readonly last_index: number | null;
  readonly miss_indices: readonly number[];
  readonly hit_indices: readonly number[];
  readonly sunk_indices: readonly number[];
}

export interface FleetJudgeResult {
  readonly game_type: "sink_the_fleet";
  readonly input: FleetRoundInput;
  readonly algorithms: readonly ScoreAlgorithmResult<FleetAlgorithmId, FleetFrame>[];
  readonly winner: FleetAlgorithmId;
  readonly settled_at?: string;
}

export interface FleetAnimationProps extends PlaybackOptions<FleetFrame> {
  cols: number;
  rows: number;
  ships: readonly (readonly number[])[];
  showStats?: boolean;
  className?: string;
}
