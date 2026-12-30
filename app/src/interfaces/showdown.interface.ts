import type { ReactNode } from "react";
import type { AlgorithmOption } from "@/interfaces/game.interface";

export interface RaceResult {
  readonly algorithm: string;
  readonly frames: readonly unknown[];
}

export interface ShowdownAnimation<Input, Result> {
  input: Input;
  result: Result;
  durationMs: number;
  isWinner: boolean;
  onFinish: () => void;
}

// Speed games end the winner's replay first and rank the rest by their metric.
interface MetricPace<Result> {
  getMetric: (result: Result) => number;
  formatMetric: (result: Result) => string;
  raceMs?: never;
}

// Score games play on one shared clock, a frame at a time for everyone. The
// longest replay takes raceMs, and the winner is only known once all are done.
interface ClockPace {
  raceMs: number;
  getMetric?: never;
  formatMetric?: never;
}

interface BaseShowdownProps<Input, Result extends RaceResult> {
  options: readonly AlgorithmOption[];
  results: {
    readonly input: Input;
    readonly algorithms: readonly Result[];
    readonly winner: string;
  } | null;
  highlight: string;
  noun: string;
  description: string;
  summary: string;
  judgingMessage: string;
  renderAnimation: (animation: ShowdownAnimation<Input, Result>) => ReactNode;
}

export type ShowdownProps<Input, Result extends RaceResult> = BaseShowdownProps<Input, Result> &
  (MetricPace<Result> | ClockPace);

export interface ShowdownJudgingProps {
  message: string;
}

export interface ShowdownErrorProps {
  message: string;
  onRetry: () => void;
}
