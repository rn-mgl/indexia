"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { JUDGE_DEBOUNCE_MS, LATEST_ROUND_DELAY_MS, ROUND_TICK_MS } from "@/configs/round.config";
import { GameContext } from "@/contexts/GameContext";
import { useUser } from "@/hooks/user.hook";
import type { BaseBet, StakeAmount } from "@/interfaces/bet.interface";
import type { JudgeState } from "@/interfaces/judge.interface";
import type { BaseRound } from "@/interfaces/round.interface";
import { getErrorMessage } from "@/utils/api.util";
import { fetchRoundBet } from "@/utils/bet.util";
import { judgeRound, settleRound } from "@/utils/judge.util";
import { fetchLatestRound, fetchRoundById, getSecondsLeft } from "@/utils/round.util";
import { fetchStreak } from "@/utils/streak.util";

const INITIAL_ROUND: BaseRound = {
  completed_at: null,
  created_at: "",
  game_type: "",
  id: "",
  results: null,
  status: "pending",
  winner: null,
  round_number: 0,
};

const INITIAL_JUDGE_STATE: JudgeState = { status: "idle", results: null, error: "" };

// Holds one round. The layout gives it the round id as its key, so a new round
// always starts with fresh state.
export const GameProvider = (
  props: React.PropsWithChildren<{ gameType: string; roundId: string }>,
) => {
  const { gameType, roundId } = props;
  const router = useRouter();
  const { animateCreditsTo } = useUser();

  const [round, setRound] = React.useState(INITIAL_ROUND);
  const [latestRoundId, setLatestRoundId] = React.useState(roundId);
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [betLocked, setBetLocked] = React.useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = React.useState("");
  const [selectedStake, setSelectedStake] = React.useState<StakeAmount>(50);
  const [judgeState, setJudgeState] = React.useState(INITIAL_JUDGE_STATE);
  const [isSettling, setIsSettling] = React.useState(false);
  const [settleError, setSettleError] = React.useState("");
  const [streak, setStreak] = React.useState<number | null>(null);

  const isRoundComplete = round.id !== "" && secondsLeft === 0;
  const isSelectionDisabled = betLocked || isRoundComplete;
  const results = judgeState.results ?? round.results;
  const needsJudging = isRoundComplete && !results && judgeState.status !== "error";

  const handleBetPlaced = React.useCallback((bet: BaseBet) => {
    setSelectedAlgorithm(bet.prediction);
    setSelectedStake(bet.amount as StakeAmount);
    setBetLocked(true);
  }, []);

  const loadStreak = React.useCallback(async () => {
    try {
      setStreak(await fetchStreak(gameType));
    } catch (error) {
      console.log(error);
    }
  }, [gameType]);

  const retryJudge = () => setJudgeState(INITIAL_JUDGE_STATE);

  // The server pays everyone, even players who left. This is what shows the
  // player their new credits and streak.
  const handleSettleRound = async () => {
    setSettleError("");
    setIsSettling(true);

    try {
      const { user } = await settleRound(roundId);

      if (user) animateCreditsTo(user.credits);

      await loadStreak();
    } catch (error) {
      setSettleError(getErrorMessage(error, "Unable to settle bets."));
    } finally {
      setIsSettling(false);
    }
  };

  React.useEffect(() => {
    let ignore = false;

    const loadRound = async () => {
      try {
        const nextRound = await fetchRoundById(roundId);

        if (ignore) return;

        setSecondsLeft(getSecondsLeft(nextRound.created_at));
        setRound(nextRound);

        // An updated streak would give a judged round away before its replay.
        if (!nextRound.results) loadStreak();

        const bet = await fetchRoundBet(roundId);

        if (bet && !ignore) handleBetPlaced(bet);
      } catch (error) {
        console.log(error);

        if (!ignore) router.replace("/indexia");
      }
    };

    loadRound();

    return () => {
      ignore = true;
    };
  }, [handleBetPlaced, loadStreak, roundId, router]);

  React.useEffect(() => {
    if (!round.created_at) return;

    const interval = setInterval(() => {
      const next = getSecondsLeft(round.created_at);
      setSecondsLeft(next);

      if (next === 0) clearInterval(interval);
    }, ROUND_TICK_MS);

    return () => clearInterval(interval);
  }, [round.created_at]);

  React.useEffect(() => {
    if (!needsJudging) return;

    let ignore = false;

    const timeoutId = setTimeout(async () => {
      try {
        const judged = await judgeRound(roundId);

        if (!ignore) setJudgeState({ status: "ready", results: judged, error: "" });
      } catch (error) {
        console.log(error);

        if (ignore) return;

        setJudgeState({ status: "error", results: null, error: getErrorMessage(error, "Unable to judge.") });
      }
    }, JUDGE_DEBOUNCE_MS);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [needsJudging, roundId]);

  React.useEffect(() => {
    if (!isRoundComplete) return;

    let ignore = false;

    const timeoutId = setTimeout(async () => {
      try {
        const latestRound = await fetchLatestRound(gameType);

        if (!ignore) setLatestRoundId(latestRound.id);
      } catch (error) {
        console.log(error);
      }
    }, LATEST_ROUND_DELAY_MS);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [gameType, isRoundComplete]);

  return (
    <GameContext.Provider
      value={{
        round: { ...round, secondsLeft, isRoundComplete },
        bet: { selectedAlgorithm, selectedStake, betLocked, isSelectionDisabled },
        latestRoundId,
        results,
        isJudging: needsJudging,
        judgeError: results ? "" : judgeState.error,
        retryJudge,
        handleSettleRound,
        isSettling,
        settleError,
        handleSelect: setSelectedAlgorithm,
        handleSelectedStake: setSelectedStake,
        handleBetPlaced,
        streak,
      }}
    >
      {props.children}
    </GameContext.Provider>
  );
};
