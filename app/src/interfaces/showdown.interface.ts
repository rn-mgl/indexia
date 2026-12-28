import type { ReactNode } from "react";
import type { AlgorithmOption } from "@/interfaces/game.interface";

export interface RaceResult {
  readonly algorithm: string;
}

export interface ShowdownAnimation<Input, Result> {
  input: Input;
  result: Result;
  durationMs: number;
  isWinner: boolean;
  onFinish: () => void;
}

export interface ShowdownProps<Input, Result extends RaceResult> {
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
  getMetric: (result: Result) => number;
  formatMetric: (result: Result) => string;
  renderAnimation: (animation: ShowdownAnimation<Input, Result>) => ReactNode;
}
