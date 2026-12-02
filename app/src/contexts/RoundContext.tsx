import React from "react";
import { BaseRound } from "../interfaces/round.interface";

interface IRound extends BaseRound {
  minutes: number;
  seconds: number;
}

export const RoundContext = React.createContext<IRound | null>(null);
