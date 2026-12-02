"use client";

import SortingAnimation from "@/components/sorting/SortingAnimation";
import type { SortingAlgorithmId } from "@/src/interfaces/sorting.interface";
import React from "react";
import { useRound } from "../../contexts/RoundProvider";

const sortingAlgorithmOptions: {
  id: SortingAlgorithmId;
  label: string;
  complexity: string;
}[] = [
  { id: "quickSort", label: "Quick Sort", complexity: "O(n log n)" },
  { id: "insertionSort", label: "Insertion Sort", complexity: "O(n²)" },
  { id: "selectionSort", label: "Selection Sort", complexity: "O(n²)" },
  { id: "bubbleSort", label: "Bubble Sort", complexity: "O(n²)" },
];

const SortShowdown = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] =
    React.useState<SortingAlgorithmId | null>(null);

  const [betLocked, setBetLocked] = React.useState(false);

  const { minutes, seconds } = useRound();

  const handleSelect = (algorithmId: SortingAlgorithmId) => {
    if (betLocked) return;

    setSelectedAlgorithm(algorithmId);
  };

  const handleBet = async () => {
    if (!selectedAlgorithm) return;

    setBetLocked(true);

    try {
      const response = await fetch(`/api/bet`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const resolve = await response.json();
    } catch (error) {
      console.log(error);
    }
  };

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
        <div className="flex flex-col text-nowrap w-32">
          <p className="font-header font-medium text-text">{option.label}</p>
        </div>

        <div className="h-16 w-full">
          <SortingAnimation algorithm={option.id} paused={!betLocked} />
        </div>

        <p className="font-mono text-xs text-text/40">{option.complexity}</p>
      </div>
    );
  });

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

            <button
              type="button"
              disabled={!selectedAlgorithm || betLocked}
              onClick={handleBet}
              className={`p-2 rounded-lg border border-text/10 font-header font-bold bg-background text-base px-4 ${
                !selectedAlgorithm || betLocked
                  ? "text-text/30 cursor-default"
                  : "text-accent cursor-pointer"
              }`}
            >
              {betLocked ? "Bet locked" : "Bet"}
            </button>
          </div>

          <div className="items-start justify-start gap-2 w-full h-full grid grid-cols-1 l-s:grid-cols-2">
            {algorithmCards}
          </div>
        </div>

        <div className="w-full p-4 rounded-lg border border-text/10 bg-surface col-span-1">
          <div className="bg-background p-2 rounded-md text-text font-mono w-full">
            <p className="text-center">
              {`0${minutes < 0 ? 0 : minutes}`} :{" "}
              {seconds < 10 ? `0${seconds < 0 ? 0 : seconds}` : seconds}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortShowdown;
