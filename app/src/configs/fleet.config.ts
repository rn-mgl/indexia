import type { FleetAlgorithmId } from "@/interfaces/fleet.interface";
import type { AlgorithmOption } from "@/interfaces/game.interface";

// Display only. Keep in sync with the server's FLEET_ALGORITHM_MULTIPLIERS,
// which decides payouts.
export const FLEET_ALGORITHM_OPTIONS = [
  { id: "hunt_target", label: "Hunt & Target", description: "Random until it hits", multiplier: 8.4 },
  { id: "checkerboard", label: "Checkerboard", description: "Every other cell", multiplier: 6.1 },
  { id: "diagonal_sweep", label: "Diagonal Sweep", description: "Spaced-out diagonals", multiplier: 3.3 },
  { id: "probability", label: "Probability", description: "Likeliest cell first", multiplier: 1.9 },
] as const satisfies readonly AlgorithmOption<FleetAlgorithmId>[];

export const FLEET_RACE_MS = 8000;
