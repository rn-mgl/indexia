import type { BaseBet } from "@/interfaces/bet.interface";
import type { RoundResults } from "@/interfaces/round.interface";
import type { BaseUser } from "@/interfaces/user.interface";

export interface JudgeState {
  status: "idle" | "ready" | "error";
  results: RoundResults | null;
  error: string;
}

export interface SettledRound {
  bet: BaseBet | null;
  user: BaseUser | null;
}
