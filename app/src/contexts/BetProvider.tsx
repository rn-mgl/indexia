import React from "react";
import { BaseBet, GetBetApiResponse } from "../interfaces/bet.interface";
import { BetContext } from "./BetContext";

export const BetProvider = ({ children }: { children: React.ReactNode }) => {
  const [bet, setBet] = React.useState<BaseBet>({
    id: "",
    amount: 0,
    created_at: "",
    payout: 0,
    prediction: "",
    round_id: "",
    user_id: "",
  });

  const getLatestBet = React.useCallback(async () => {
    try {
      const response = await fetch(`/api/bet`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const resolve: GetBetApiResponse = await response.json();

      if (!resolve.success) {
        throw new Error(resolve.data.error);
      }

      const { bet } = resolve.data;

      setBet(bet);
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <BetContext.Provider value={{ ...bet }}>{children}</BetContext.Provider>
  );
};
