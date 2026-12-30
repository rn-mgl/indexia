import type { PlaybackOptions } from "@/interfaces/playback.interface";

export interface SortFrame {
  readonly values: readonly number[];
  readonly activeIndices: readonly number[];
  readonly pivotIndex: number | null;
  readonly settledIndices: readonly number[];
}

export interface FrameHighlights {
  activeIndices?: readonly number[];
  pivotIndex?: number | null;
}

export type SortingAlgorithm = (
  values: readonly number[],
) => readonly SortFrame[];

export type SortingAlgorithmId =
  | "quick_sort"
  | "insertion_sort"
  | "double_selection_sort"
  | "comb_sort";

export interface SortingAnimationProps extends PlaybackOptions<SortFrame> {
  doneColorClassName?: string;
}

export interface SortingRoundInput {
  readonly array: readonly number[];
  readonly algorithms: readonly SortingAlgorithmId[];
}

export interface SortingAlgorithmResult {
  readonly algorithm: SortingAlgorithmId;
  readonly duration_ms: number;
  readonly frames: readonly SortFrame[];
}

export interface SortingJudgeResult {
  readonly game_type: "sorting_showdown";
  readonly input: SortingRoundInput;
  readonly algorithms: readonly SortingAlgorithmResult[];
  readonly winner: SortingAlgorithmId;
  readonly settled_at?: string;
}

export interface SortingPreviewProps {
  algorithm: SortingAlgorithmId;
}
