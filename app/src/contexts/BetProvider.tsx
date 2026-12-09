"use client";

import React from "react";
import { BaseBet, GetBetApiResponse } from "../interfaces/bet.interface";
import { BetContext } from "./BetContext";
import { useRound } from "./RoundProvider";
import { SortingAlgorithmId } from "../interfaces/sorting.interface";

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

  const [betLocked, setBetLocked] = React.useState(false);

  const [selectedAlgorithm, setSelectedAlgorithm] =
    React.useState<SortingAlgorithmId | null>(null);

  const [selectedStake, setSelectedStake] = React.useState<
    0 | 25 | 50 | 75 | 100
  >(50);

  const round = useRound();

  const handleSelect = React.useCallback(
    (algorithmId: SortingAlgorithmId) => {
      if (betLocked) return;

      setSelectedAlgorithm(algorithmId);
    },
    [betLocked],
  );

  const handleSelectedStake = React.useCallback(
    (stake: 0 | 25 | 50 | 75 | 100) => {
      setSelectedStake(stake);
    },
    [],
  );

  const handleBetLocked = React.useCallback((status: boolean) => {
    setBetLocked(status);
  }, []);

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

        if (!latestBet) return;

        setBet(latestBet);
        setSelectedAlgorithm(latestBet.prediction as SortingAlgorithmId);
        setSelectedStake(latestBet.amount);
        setBetLocked(true);
      } catch (error) {
        console.log(error);
      }
    };

    getLatestBet();
  }, [bet.id, round.id]);

  return (
    <BetContext.Provider
      value={{
        ...bet,
        selectedAlgorithm,
        selectedStake,
        betLocked,
        handleBetLocked,
        handleSelect,
        handleSelectedStake,
      }}
    >
      {children}
    </BetContext.Provider>
  );
};

export const useBet = () => {
  const context = React.useContext(BetContext);

  if (!context) {
    throw new Error("Can't use context");
  }

  return context;
};
