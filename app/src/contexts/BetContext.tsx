import React from "react";
import { BaseBet } from "../interfaces/bet.interface";
import { SortingAlgorithmId } from "../interfaces/sorting.interface";

interface IBet extends BaseBet {
  selectedAlgorithm: SortingAlgorithmId | null;
  selectedStake: 0 | 25 | 50 | 75 | 100;
  betLocked: boolean;
  handleBetLocked: (status: boolean) => void;
  handleSelect: (algorithmId: SortingAlgorithmId) => void;
  handleSelectedStake: (stake: 0 | 25 | 50 | 75 | 100) => void;
}

export const BetContext = React.createContext<IBet | null>(null);
