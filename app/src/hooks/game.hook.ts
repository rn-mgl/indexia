import React from "react";
import { GameContext } from "@/contexts/GameContext";

export const useGame = () => {
  const context = React.useContext(GameContext);

  if (!context) {
    throw new Error("Can't use game context");
  }

  return context;
};
