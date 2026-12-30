// Games judged on how well an algorithm played instead of how long it ran.
export interface ScoreAlgorithmResult<Id extends string, Frame> {
  readonly algorithm: Id;
  readonly score: number;
  readonly tie_break: number;
  readonly frames: readonly Frame[];
}

export interface ReplayStat {
  label: string;
  value: string | number;
}

export interface ReplayBoardProps {
  // Size of the board in SVG units.
  width: number;
  height: number;
  label: string;
  stats?: readonly ReplayStat[];
  className?: string;
}
