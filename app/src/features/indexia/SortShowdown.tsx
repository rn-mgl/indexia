"use client";

import React from "react";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import { STAKE_AMOUNTS } from "@/configs/bet.config";
import { SORTING_ALGORITHM_OPTIONS } from "@/configs/sorting.config";
import { useGame } from "@/contexts/GameProvider";
import type {
  PlaceBetApiResponse,
  PlaceBetPayload,
  UpdateBetApiResponse,
  UpdateBetPayload,
} from "@/interfaces/bet.interface";
import { formatRoundTime } from "@/utils/round.util";
import { getSortingAlgorithmOption } from "@/utils/sorting.util";

const SortShowdown = () => {
  const game = useGame();
  const round = game.round;
  const bet = game.bet;

  const [isLockingBet, setIsLockingBet] = React.useState(false);
  const patchedBetId = React.useRef("");

  const selectedAlgorithmDetails = getSortingAlgorithmOption(
    bet.selectedAlgorithm,
  );

  const handleLockInBet = async () => {
    if (
      !selectedAlgorithmDetails ||
      !round.id ||
      round.isRoundComplete ||
      bet.betLocked ||
      isLockingBet
    ) {
      return;
    }

    setIsLockingBet(true);

    try {
      const payload: PlaceBetPayload = {
        amount: bet.selectedStake,
        payout: 0,
        prediction: selectedAlgorithmDetails.id,
        round_id: round.id,
      };

      const response = await fetch(`/api/bet`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const resolve: PlaceBetApiResponse = await response.json();

      if (!resolve.success) {
        throw new Error(resolve.data.error);
      }

      // Only lock the controls after the API confirms the bet.
      game.handleBetPlaced(resolve.data.bet);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLockingBet(false);
    }
  };

  // Temporary frontend payout calculation until the backend owns settlement.
  React.useEffect(() => {
    if (
      !round.isRoundComplete ||
      !bet.id ||
      !bet.betLocked ||
      !selectedAlgorithmDetails ||
      patchedBetId.current === bet.id
    ) {
      return;
    }

    const patchBet = async () => {
      patchedBetId.current = bet.id;

      try {
        const payload: UpdateBetPayload = {
          payout: bet.selectedStake * selectedAlgorithmDetails.multiplier,
        };

        const response = await fetch(`/api/bet/${bet.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const resolve: UpdateBetApiResponse = await response.json();

        if (!resolve.success) {
          throw new Error(resolve.data.error);
        }
      } catch (error) {
        console.log(error);
      }
    };

    patchBet();
  }, [
    bet.betLocked,
    bet.id,
    bet.selectedStake,
    round.isRoundComplete,
    selectedAlgorithmDetails,
  ]);

  const mappedStakes = STAKE_AMOUNTS.map((stake) => {
    return (
      <button
        type="button"
        onClick={() => game.handleSelectedStake(stake)}
        disabled={bet.betLocked}
        tabIndex={bet.betLocked ? -1 : 0}
        key={stake}
        className={`p-2 rounded-md w-full text-xs font-bold font-mono ${bet.betLocked ? "opacity-50" : ""}
          ${stake === bet.selectedStake ? "bg-secondary text-background" : "text-text bg-background border-text/20 border"}`}
      >
        {stake}
      </button>
    );
  });

  const algorithmCards = SORTING_ALGORITHM_OPTIONS.map((option) => {
    const isSelected = option.id === bet.selectedAlgorithm;

    return (
      <div
        key={option.id}
        role="button"
        tabIndex={bet.betLocked ? -1 : 0}
        aria-pressed={isSelected}
        aria-disabled={bet.betLocked}
        onClick={() => game.handleSelect(option.id)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            game.handleSelect(option.id);
          }
        }}
        className={`bg-background p-2 h-full gap-2 border w-full rounded-lg flex flex-col items-start justify-between text-left transition-colors ${
          isSelected
            ? "border-primary bg-primary/5 cursor-default"
            : "border-text/20 cursor-pointer"
        } ${bet.betLocked ? "cursor-default" : ""}`}
      >
        <div className="flex flex-row items-center justify-between text-nowrap w-full">
          <p className="font-header font-medium text-text ">{option.label}</p>

          <p className="p-1 rounded-md bg-accent/20 font-mono text-accent">
            {option.multiplier}×
          </p>
        </div>

        <div className="h-16 w-full">
          <SortingAnimation
            algorithm={option.id}
            paused={!round.isRoundComplete}
          />
        </div>

        <p className="font-mono text-xs text-text/40">{option.complexity}</p>
      </div>
    );
  });

  const canLockBet =
    !round.isRoundComplete &&
    !bet.betLocked &&
    !isLockingBet &&
    round.id !== "";

  return (
    <div className="flex flex-col items-start justify-between gap-8 p-4 w-full h-auto">
      <div className="font-header flex flex-col gap-4 w-full">
        <p className="text-text font-bold text-2xl t:text-3xl l-s:text-4xl">
          Pick the <span className="text-primary">fastest</span> sort.
          <br />
          Stack your credits.
        </p>

        <p className="text-sm text-text/50 font-light l-s:text-base">
          Four algorithms. One shuffled array. Back the one you think finishes
          first — fewer steps wins the pot.
        </p>

        <div className="border border-text/30 w-fit p-1 rounded-md px-2">
          <p className="text-accent font-mono text-xs text-nowrap">
            Play credits only · no real money
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-3">
        <div className="w-full flex bg-surface p-4 rounded-xl border border-text/10 h-auto flex-col items-start justify-between gap-4 text-xs col-span-2">
          <div className="flex flex-col items-start justify-between gap-4 t:flex-row w-full">
            <div>
              <p className="font-header text-text text-lg font-bold">
                Round #N · Sort Showdown
              </p>
              <p className="font-body text-text/40">
                24 random elements · winner = first to a fully sorted array
              </p>
            </div>
          </div>

          <div className="items-start justify-start gap-2 w-full h-full grid grid-cols-1 l-s:grid-cols-2">
            {algorithmCards}
          </div>
        </div>

        <div className="w-full p-4 rounded-lg border border-text/10 bg-surface col-span-1 flex flex-col gap-4">
          <div className="bg-background p-2 rounded-md text-text font-mono w-full">
            <p className="text-center">
              {formatRoundTime(round.minutes, round.seconds)}
            </p>
          </div>

          {selectedAlgorithmDetails && (
            <div className="bg-background p-2 rounded-md border border-secondary flex flex-row items-center justify-between">
              <div className="">
                <p className=" font-body text-sm text-text">
                  {selectedAlgorithmDetails.label}
                </p>
                <p className=" font-body text-xs text-text/50">
                  {selectedAlgorithmDetails.complexity}
                </p>
              </div>

              <p className="font-mono text-accent text-sm">
                {selectedAlgorithmDetails.multiplier}×
              </p>
            </div>
          )}

          <div className="w-full flex flex-col gap-2">
            <p className="font-header text-xs text-text/50 font-medium tracking-widest">
              STAKE
            </p>

            <div className="w-full flex flex-row gap-2">{mappedStakes}</div>
          </div>

          {selectedAlgorithmDetails && (
            <div className="w-full p-2 rounded-md bg-background flex flex-col gap-4">
              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body">Stake</p>
                <p className="font-mono font-medium text-text">
                  {bet.selectedStake}
                </p>
              </div>

              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body">Odds</p>
                <p className="font-mono font-medium text-accent">
                  {selectedAlgorithmDetails.multiplier}×
                </p>
              </div>

              <div className="w-full border border-text/20"></div>

              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body font-medium">
                  Potential win
                </p>
                <p className="font-mono font-medium text-primary text-lg">
                  +{bet.selectedStake * selectedAlgorithmDetails.multiplier}
                </p>
              </div>
            </div>
          )}

          {selectedAlgorithmDetails &&
            (bet.betLocked ? (
              <div className="w-full text-center p-2.5 rounded-lg bg-accent/50 font-body text-background text-xs font-bold">
                Locked
              </div>
            ) : (
              <button
                type="button"
                onClick={handleLockInBet}
                disabled={!canLockBet}
                className={`w-full p-2.5 rounded-lg bg-primary font-body text-background text-xs font-bold ${
                  canLockBet ? "" : "opacity-50"
                }`}
              >
                {isLockingBet ? "Locking..." : "Lock In"}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SortShowdown;
