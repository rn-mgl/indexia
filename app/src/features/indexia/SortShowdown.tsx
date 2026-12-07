"use client";

import SortingAnimation from "@/components/sorting/SortingAnimation";
import type { SortingAlgorithmId } from "@/src/interfaces/sorting.interface";
import React from "react";
import { useRound } from "../../contexts/RoundProvider";

const sortingAlgorithmOptions: {
  id: SortingAlgorithmId;
  label: string;
  complexity: string;
  multiplier: number;
}[] = [
  {
    id: "quickSort",
    label: "Quick Sort",
    complexity: "O(n log n)",
    multiplier: 1.6,
  },
  {
    id: "insertionSort",
    label: "Insertion Sort",
    complexity: "O(n²)",
    multiplier: 3.2,
  },
  {
    id: "selectionSort",
    label: "Selection Sort",
    complexity: "O(n²)",
    multiplier: 4.5,
  },
  {
    id: "bubbleSort",
    label: "Bubble Sort",
    complexity: "O(n²)",
    multiplier: 6.0,
  },
];

const stakes = [25, 50, 75, 100] as const;

const SortShowdown = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] =
    React.useState<SortingAlgorithmId | null>(null);

  const [selectedStake, setSelectedStake] = React.useState<25 | 50 | 75 | 100>(
    50,
  );

  const [betLocked, setBetLocked] = React.useState(false);

  const round = useRound();

  // const roundDone = false;

  const handleSelect = (algorithmId: SortingAlgorithmId) => {
    if (betLocked) return;

    setSelectedAlgorithm(algorithmId);
  };

  const handleSelectedStake = (stake: 25 | 50 | 75 | 100) => {
    setSelectedStake(stake);
  };

  const handleLockInbet = async () => {
    try {
      if (!selectedAlgorithmDetails) return;

      setBetLocked(true);

      const body = {
        amount: selectedStake,
        payout: selectedStake * selectedAlgorithmDetails?.multiplier,
        prediction: 100 - selectedAlgorithmDetails.multiplier * 10,
        round_id: round.id,
      };

      try {
        const response = await fetch(`/api/bet`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        });

        const resolve = await response.json();

        console.log(resolve);
      } catch (error) {
        console.log(error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const selectedAlgorithmDetails =
    selectedAlgorithm &&
    sortingAlgorithmOptions.find((algo) => algo.id === selectedAlgorithm);

  const mappedStakes = stakes.map((stake) => {
    return (
      <button
        onClick={() => handleSelectedStake(stake)}
        disabled={betLocked}
        tabIndex={betLocked ? -1 : 1}
        key={stake}
        className={`p-2 rounded-md w-full text-xs font-bold font-mono ${betLocked ? "opacity-50" : ""}
          ${stake === selectedStake ? "bg-secondary text-background" : "text-text bg-background border-text/20 border"}`}
      >
        {stake}
      </button>
    );
  });

  const algorithmCards = sortingAlgorithmOptions.map((option) => {
    const isSelected = option.id === selectedAlgorithm;

    return (
      <div
        key={option.id}
        role="button"
        tabIndex={betLocked ? -1 : 0}
        aria-pressed={isSelected}
        aria-disabled={betLocked}
        onClick={() => handleSelect(option.id)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleSelect(option.id);
          }
        }}
        className={`bg-background p-2 h-full gap-2 border w-full rounded-lg flex flex-col items-start justify-between text-left transition-colors ${
          isSelected
            ? "border-primary bg-primary/5 cursor-default"
            : "border-text/20 cursor-pointer"
        } ${betLocked ? "cursor-default" : ""}`}
      >
        <div className="flex flex-row items-center justify-between text-nowrap w-full">
          <p className="font-header font-medium text-text ">{option.label}</p>

          <p className="p-1 rounded-md bg-accent/20 font-mono text-accent">
            {option.multiplier}×
          </p>
        </div>

        <div className="h-16 w-full">
          <SortingAnimation algorithm={option.id} paused={!betLocked} />
        </div>

        <p className="font-mono text-xs text-text/40">{option.complexity}</p>
      </div>
    );
  });

  React.useEffect(() => {
    const bet = async () => {
      if (!selectedAlgorithmDetails) return;

      setBetLocked(true);

      const body = {
        amount: selectedStake,
        payout: selectedStake * selectedAlgorithmDetails?.multiplier,
        prediction: 100 - selectedAlgorithmDetails.multiplier * 10,
        round_id: round.id,
      };

      try {
        const response = await fetch(`/api/bet`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        });

        const resolve = await response.json();

        console.log(resolve);
      } catch (error) {
        console.log(error);
      } finally {
        setBetLocked(false);
      }
    };

    if (round.minutes <= 0 && round.seconds <= 0) {
      bet();
    }
  }, [
    round.id,
    round.minutes,
    round.seconds,
    selectedAlgorithmDetails,
    selectedStake,
  ]);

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
              {`0${round.minutes < 0 ? 0 : round.minutes}`} :{" "}
              {round.seconds < 10
                ? `0${round.seconds < 0 ? 0 : round.seconds}`
                : round.seconds}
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
                  {selectedStake}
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
                  +{selectedStake * selectedAlgorithmDetails.multiplier}
                </p>
              </div>
            </div>
          )}

          {selectedAlgorithmDetails &&
            (betLocked ? (
              <div className="w-full text-center p-2.5 rounded-lg bg-accent/50 font-body text-background text-xs font-bold">
                Locked
              </div>
            ) : (
              <button
                onClick={handleLockInbet}
                className="w-full p-2.5 rounded-lg bg-primary font-body text-background text-xs font-bold"
              >
                Lock In
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SortShowdown;
