"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { GameContext } from "@/contexts/GameContext";
import { useUser } from "@/contexts/UserProvider";
import {
  JUDGE_DEBOUNCE_MS,
  LATEST_ROUND_DELAY_MS,
  ROUND_DURATION_MS,
  ROUND_TICK_MS,
} from "@/configs/round.config";
import {
  BaseBet,
  GetBetApiResponse,
  StakeAmount,
} from "@/interfaces/bet.interface";
import type { SortingJudgeResult } from "@/interfaces/judge.interface";
import { BaseRound } from "@/interfaces/round.interface";
import { SortingAlgorithmId } from "@/interfaces/sorting.interface";
import { judgeRound, settleRoundBets } from "@/utils/judge.util";
import { fetchLatestRound, fetchRoundById } from "@/utils/round.util";
import { fetchStreak } from "@/utils/streak.util";
import { isSortingAlgorithmId } from "@/utils/sorting.util";

interface JudgeState {
  status: "idle" | "ready" | "error";
  result: SortingJudgeResult | null;
  error: string;
}

const INITIAL_ROUND: BaseRound = {
  completed_at: null,
  created_at: "",
  game_type: "",
  id: "",
  input_data: {
    algorithms: [],
    array: [],
  },
  results: null,
  status: "pending",
  winner: null,
  round_number: 0,
};

const INITIAL_BET: BaseBet = {
  id: "",
  amount: 0,
  created_at: "",
  payout: 0,
  prediction: "quick_sort",
  round_id: "",
  user_id: "",
};

const INITIAL_JUDGE_STATE: JudgeState = {
  status: "idle",
  result: null,
  error: "",
};

export const GameProvider = (
  props: React.PropsWithChildren<{ gameType: string; roundId: string }>,
) => {
  const router = useRouter();
  const { applyUser, animateCreditsTo } = useUser();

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
  const [judgeState, setJudgeState] =
    React.useState<JudgeState>(INITIAL_JUDGE_STATE);
  const [isSettling, setIsSettling] = React.useState(false);
  const [isSettled, setIsSettled] = React.useState(false);
  const [settleError, setSettleError] = React.useState("");
  const [streak, setStreak] = React.useState(0);

  const previousRoundId = React.useRef("");
  const settledRoundId = React.useRef("");

  const isRoundLoading = props.roundId !== "" && round.id !== props.roundId;
  const judgeResult = judgeState.result ?? round.results;
  const judgeError = judgeResult ? "" : judgeState.error;
  const isJudging =
    isRoundComplete &&
    round.id !== "" &&
    !judgeResult &&
    judgeState.status !== "error";

  const applyRound = React.useCallback((nextRound: BaseRound) => {
    setRound(nextRound);

    if (previousRoundId.current === nextRound.id) return;

    previousRoundId.current = nextRound.id;

    const remaining = Math.max(
      0,
      new Date(nextRound.created_at).getTime() + ROUND_DURATION_MS - Date.now(),
    );

    setMinutes(Math.floor(remaining / 60000));
    setSeconds(Math.floor((remaining % 60000) / 1000));
    setIsRoundComplete(remaining <= 0);
    setBet(INITIAL_BET);
    setBetLocked(false);
    setSelectedAlgorithm(null);
    setSelectedStake(50);
    setJudgeState(INITIAL_JUDGE_STATE);
    setIsSettling(false);
    setIsSettled(false);
    setSettleError("");
    settledRoundId.current = "";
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

  const handleBetPlaced = React.useCallback((placedBet: BaseBet) => {
    setBet(placedBet);
    setSelectedAlgorithm(
      isSortingAlgorithmId(placedBet.prediction) ? placedBet.prediction : null,
    );
    setSelectedStake(placedBet.amount as StakeAmount);
    setBetLocked(true);
  }, []);

  const retryJudge = React.useCallback(() => {
    setJudgeState({ ...INITIAL_JUDGE_STATE });
  }, []);

  const handleSettleRound = React.useCallback(async () => {
    if (!round.id || !judgeResult || settledRoundId.current === round.id) {
      return;
    }

    settledRoundId.current = round.id;
    setSettleError("");
    setIsSettling(true);

    try {
      const data = await settleRoundBets(round.id);

      if (data.settlement.bet) {
        setBet(data.settlement.bet);
      }

      if (data.user) {
        applyUser(data.user);
        animateCreditsTo(data.user.credits);
      }

      const nextStreak = await fetchStreak(round.game_type).catch((error) => {
        console.log(error);
        return null;
      });
      if (nextStreak !== null) setStreak(nextStreak);

      setJudgeState((previous) => ({
        ...previous,
        status: previous.status === "error" ? "ready" : previous.status,
        result: judgeResult
          ? { ...judgeResult, settled_at: data.settlement.settled_at }
          : null,
        error: "",
      }));
      setIsSettled(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to settle bets.";

      setSettleError(message);
      settledRoundId.current = "";
    } finally {
      setIsSettling(false);
    }
  }, [animateCreditsTo, applyUser, judgeResult, round.game_type, round.id]);

  const retrySettle = React.useCallback(() => {
    settledRoundId.current = "";
    setSettleError("");
    handleSettleRound();
  }, [handleSettleRound]);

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

  React.useEffect(() => {
    const gameType = round.game_type || props.gameType;
    if (!gameType) return;

    let ignore = false;

    fetchStreak(gameType)
      .then((nextStreak) => {
        if (!ignore) setStreak(nextStreak);
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      ignore = true;
    };
  }, [props.gameType, round.game_type]);

  React.useEffect(() => {
    if (
      !isRoundComplete ||
      round.id === "" ||
      round.id !== props.roundId ||
      judgeResult ||
      judgeState.status === "error"
    ) {
      return;
    }

    let ignore = false;

    const timeoutId = setTimeout(async () => {
      try {
        const result = await judgeRound(round.id);

        if (ignore) return;

        setJudgeState({
          status: "ready",
          result: result.results,
          error: "",
        });
      } catch (error) {
        console.log(error);

        if (ignore) return;

        const message =
          error instanceof Error ? error.message : "Unable to judge.";

        setJudgeState({
          status: "error",
          result: null,
          error: message,
        });
      }
    }, JUDGE_DEBOUNCE_MS);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [isRoundComplete, judgeResult, judgeState.status, props.roundId, round.id]);


  React.useEffect(() => {
    if (!props.roundId || !isRoundComplete) return;

    let ignore = false;

    const timeoutId = setTimeout(async () => {
      try {
        const latestRound = await fetchLatestRound();

        if (!ignore) setLatestRoundId(latestRound.id);
      } catch (error) {
        console.log(error);
      }
    }, LATEST_ROUND_DELAY_MS);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [isRoundComplete, props.roundId, round.id]);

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
          throw new Error(resolve.data.message);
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
        judgeResult,
        isJudging,
        judgeError,
        retryJudge,
        handleSettleRound,
        retrySettle,
        isSettling,
        isSettled,
        settleError,
        handleSelect,
        handleSelectedStake,
        handleBetPlaced,
        streak,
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
