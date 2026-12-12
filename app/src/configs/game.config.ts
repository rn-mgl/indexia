import type { GameOption } from "@/interfaces/game.interface";

export const GAMES = [
  {
    id: "sorting_showdown",
    name: "Sorting Showdown",
    description:
      "Back the sorting algorithm you think will finish first. Faster sorts pay more.",
  },
] as const satisfies readonly GameOption[];
