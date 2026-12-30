import type { PlaybackOptions } from "@/interfaces/playback.interface";
import type { ScoreAlgorithmResult } from "@/interfaces/score.interface";

export type RouteAlgorithmId =
  | "rubber_band"
  | "untangler"
  | "farthest_insertion"
  | "savings";

export interface RouteCity {
  readonly x: number;
  readonly y: number;
}

// Two city positions in the cities list.
export type RouteEdge = readonly [number, number];

export interface RouteRoundInput {
  readonly cities: readonly RouteCity[];
  readonly algorithms: readonly RouteAlgorithmId[];
}

export interface RouteFrame {
  readonly edges: readonly RouteEdge[];
  readonly distance: number;
}

export interface RouteJudgeResult {
  readonly game_type: "road_trip";
  readonly input: RouteRoundInput;
  readonly algorithms: readonly ScoreAlgorithmResult<RouteAlgorithmId, RouteFrame>[];
  readonly winner: RouteAlgorithmId;
  readonly settled_at?: string;
}

export interface RouteAnimationProps extends PlaybackOptions<RouteFrame> {
  cities: readonly RouteCity[];
  showStats?: boolean;
  className?: string;
}
