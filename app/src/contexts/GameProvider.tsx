"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { GameContext } from "@/contexts/GameContext";
import {
  LATEST_ROUND_DELAY_MS,
  ROUND_DURATION_MS,
  ROUND_TICK_MS,
} from "@/configs/round.config";
import {
  BaseBet,
  GetBetApiResponse,
  StakeAmount,
} from "@/interfaces/bet.interface";
import { BaseRound } from "@/interfaces/round.interface";
import { SortingAlgorithmId } from "@/interfaces/sorting.interface";
import { fetchLatestRound, fetchRoundById } from "@/utils/round.util";
import { isSortingAlgorithmId } from "@/utils/sorting.util";

const INITIAL_ROUND: BaseRound = {
  completed_at: "",
  created_at: "",
  game_type: "",
  id: "",
  input_data: {},
  results: null,
  status: "",
  winner: "",
};

const INITIAL_BET: BaseBet = {
  id: "",
  amount: 0,
  created_at: "",
  payout: 0,
  prediction: "",
  round_id: "",
  user_id: "",
};

export const GameProvider = (
  props: React.PropsWithChildren<{ roundId: string }>,
) => {
  const router = useRouter();

  const [round, setRound] = React.useState<BaseRound>(INITIAL_ROUND);
  const [latestRoundId, setLatestRoundId] = React.useState("");
  const [minutes, setMinutes] = React.useState(0);
  const [seconds, setSeconds] = React.useState(0);
  const [isRoundComplete, setIsRoundComplete] = React.useState(false);

  const [bet, setBet] = React.useState<BaseBet>(INITIAL_BET);
  const [betLocked, setBetLocked] = React.useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] =
    React.useState<SortingAlgorithmId | null>(null);
  const [selectedStake, setSelectedStake] = React.useState<StakeAmount>(50);

  const previousRoundId = React.useRef("");

  const isRoundLoading = props.roundId !== "" && round.id !== props.roundId;

  const applyRound = React.useCallback((nextRound: BaseRound) => {
    setRound(nextRound);

    // A new round starts with a fresh selection.
    if (previousRoundId.current === nextRound.id) return;

    previousRoundId.current = nextRound.id;

    setBet(INITIAL_BET);
    setBetLocked(false);
    setSelectedAlgorithm(null);
    setSelectedStake(50);
  }, []);

  const handleSelect = React.useCallback(
    (algorithmId: SortingAlgorithmId) => {
      if (betLocked || isRoundComplete) return;

      setSelectedAlgorithm(algorithmId);
    },
    [betLocked, isRoundComplete],
  );

  const handleSelectedStake = React.useCallback(
    (stake: StakeAmount) => {
      if (betLocked || isRoundComplete) return;

      setSelectedStake(stake);
    },
    [betLocked, isRoundComplete],
  );

  // Lock the controls only after the API confirms the bet exists.
  const handleBetPlaced = React.useCallback((placedBet: BaseBet) => {
    setBet(placedBet);
    setSelectedAlgorithm(
      isSortingAlgorithmId(placedBet.prediction) ? placedBet.prediction : null,
    );
    setSelectedStake(placedBet.amount);
    setBetLocked(true);
  }, []);

  // Load the round selected from the game list.
  React.useEffect(() => {
    if (!props.roundId) return;

    let ignore = false;

    const loadRound = async () => {
      try {
        const nextRound = await fetchRoundById(props.roundId);

        if (ignore) return;

        applyRound(nextRound);
        setLatestRoundId(nextRound.id);
      } catch (error) {
        console.log(error);

        if (!ignore) router.replace("/indexia");
      }
    };

    loadRound();

    return () => {
      ignore = true;
    };
  }, [applyRound, props.roundId, router]);

  // Once the timer finishes, check for the next round for the link only.
  React.useEffect(() => {
    if (!props.roundId || !isRoundComplete) return;

    let ignore = false;

    const timeoutId = setTimeout(async () => {
      try {
        const latestRound = await fetchLatestRound();

        if (ignore) return;

        setLatestRoundId(latestRound.id);
      } catch (error) {
        console.log(error);
      }
    }, LATEST_ROUND_DELAY_MS);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [isRoundComplete, props.roundId]);

  // Derive the countdown from the round's creation timestamp.
  React.useEffect(() => {
    if (!round.created_at) return;

    const updateTime = () => {
      const remaining = Math.max(
        0,
        new Date(round.created_at).getTime() + ROUND_DURATION_MS - Date.now(),
      );

      setMinutes(Math.floor(remaining / 60000));
      setSeconds(Math.floor((remaining % 60000) / 1000));
      setIsRoundComplete(remaining <= 0);
    };

    const timeoutId = setTimeout(updateTime, 0);
    const interval = setInterval(updateTime, ROUND_TICK_MS);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(interval);
    };
  }, [round.created_at]);

  // Restore an existing bet for the current round.
  React.useEffect(() => {
    if (bet.id !== "" || round.id === "") return;

    let ignore = false;

    const getLatestBet = async () => {
      try {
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

        if (!latestBet || ignore) return;

        handleBetPlaced(latestBet);
      } catch (error) {
        console.log(error);
      }
    };

    getLatestBet();

    return () => {
      ignore = true;
    };
  }, [bet.id, handleBetPlaced, round.id]);

  return (
    <GameContext.Provider
      value={{
        round: { ...round, minutes, seconds, isRoundComplete },
        bet: { ...bet, selectedAlgorithm, selectedStake, betLocked },
        latestRoundId,
        isRoundLoading,
        handleSelect,
        handleSelectedStake,
        handleBetPlaced,
      }}
    >
      {props.children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = React.useContext(GameContext);

  if (!context) {
    throw new Error("Can't use game context");
  }

  return context;
};
