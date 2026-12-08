import React from "react";
import { BaseBet, GetBetApiResponse } from "../interfaces/bet.interface";
import { BetContext } from "./BetContext";
import { useRound } from "./RoundProvider";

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

  const round = useRound();

  React.useEffect(() => {
    const getLatestBet = async () => {
      try {
        // if there's already a bet record or no round fetched yet - stop
        if (bet.id !== "" || round.id === "") return;

        const searchParams = {
          round_id: round.id,
        };

        const query = new URLSearchParams(searchParams).toString();

        const response = await fetch(`/api/bet?${query}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const resolve: GetBetApiResponse = await response.json();

        if (!resolve.success) {
          throw new Error(resolve.data.error);
        }

        const { bet: latestBet } = resolve.data;

        setBet(latestBet);
      } catch (error) {
        console.log(error);
      }
    };

    getLatestBet();
  }, [bet.id, round.id]);

  return (
    <BetContext.Provider value={{ ...bet }}>{children}</BetContext.Provider>
  );
};
