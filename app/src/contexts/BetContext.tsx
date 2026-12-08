import React from "react";
import { BaseBet } from "../interfaces/bet.interface";

export const BetContext = React.createContext<BaseBet | null>(null);
