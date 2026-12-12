import type { StakeAmount } from "@/src/interfaces/bet.interface";

export const STAKE_AMOUNTS = [
  25, 50, 75, 100,
] as const satisfies readonly StakeAmount[];
