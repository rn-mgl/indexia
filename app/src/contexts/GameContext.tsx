import React from "react";
import type { GameContextValue } from "@/interfaces/game.interface";

export const GameContext = React.createContext<GameContextValue | null>(null);
