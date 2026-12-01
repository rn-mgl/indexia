"use client";

import React from "react";
import { RoundContext } from "./RoundContext";

export const RoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [round, setRound] = React.useState({
    game_type: "sorting_showdown",
  });

  return (
    <RoundContext.Provider value={{ ...round }}>
      {children}
    </RoundContext.Provider>
  );
};

export const useRound = () => {
  const context = React.useContext(RoundContext);

  if (!context) {
    throw new Error("useRound must be used within RoundProvider");
  }

  return context;
};
