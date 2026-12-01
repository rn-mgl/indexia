import React from "react";

interface IRound {
  game_type: string;
}

export const RoundContext = React.createContext<IRound | null>(null);
