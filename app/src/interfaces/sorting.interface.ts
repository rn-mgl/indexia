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
  | "selection_sort"
  | "bubble_sort";

export interface SortingAlgorithmOption {
  id: SortingAlgorithmId;
  label: string;
  complexity: string;
  multiplier: number;
}

export interface SortingAnimationProps {
  algorithm: SortingAlgorithmId;
  initialValues?: readonly number[];
  frames?: readonly SortFrame[];
  durationMs?: number;
  stepMs?: number;
  pauseMs?: number;
  paused?: boolean;
  loop?: boolean;
  onFinish?: () => void;
  doneColorClassName?: string;
}
