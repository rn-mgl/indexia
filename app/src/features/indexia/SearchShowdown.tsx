"use client";

import React from "react";
import Link from "next/link";
import SearchAnimation from "@/components/search/SearchAnimation";
import { STAKE_AMOUNTS } from "@/configs/bet.config";
import { SEARCH_ALGORITHM_OPTIONS, getSearchAlgorithmOption } from "@/configs/search.config";
import { useGame } from "@/contexts/GameProvider";
import { useUser } from "@/contexts/UserProvider";
import type { PlaceBetApiResponse, PlaceBetPayload } from "@/interfaces/bet.interface";
import type { SearchAlgorithmId, SearchAlgorithmResult, SearchJudgeResult, SearchRoundInput } from "@/interfaces/search.interface";
import { formatRoundTime } from "@/utils/round.util";

const isSearchJudgeResult = (value: unknown): value is SearchJudgeResult => {
  return typeof value === "object" && value !== null && "game_type" in value &&
    (((value as { game_type?: unknown }).game_type === "binary_tree_search_time") ||
      ((value as { game_type?: unknown }).game_type === "binary_tree_search_lookups")) &&
    "input" in value && "algorithms" in value;
};

const isSearchInput = (value: unknown): value is SearchRoundInput => {
  return typeof value === "object" && value !== null && "tree" in value && "target_id" in value && "metric" in value;
};

const isSearchAlgorithmId = (value: string | null): value is SearchAlgorithmId => {
  return SEARCH_ALGORITHM_OPTIONS.some((option) => option.id === value);
};

const Loading = () => (
  <div className="fade-in flex flex-col items-start justify-start gap-8 p-4 w-full h-auto">
    <div className="flex flex-col gap-4 w-full animate-pulse">
      <div className="h-9 w-3/4 max-w-md rounded-lg bg-surface" />
      <div className="h-4 w-full max-w-xl rounded bg-surface" />
      <div className="h-5 w-48 rounded bg-surface" />
    </div>
    <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-3 animate-pulse">
      <div className="col-span-2 h-72 rounded-xl bg-surface" />
      <div className="col-span-1 h-72 rounded-xl bg-surface" />
    </div>
  </div>
);

const Judging = () => (
  <div className="fade-in flex flex-col items-start justify-start gap-8 p-4 w-full h-auto">
    <div className="w-full rounded-xl border border-text/10 bg-surface flex flex-col items-center justify-center gap-3 p-8">
      <span className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <p className="font-header text-text text-lg font-bold">Judging the competition...</p>
      <p className="font-body text-sm text-text/50 text-center">Running every search on the same tree.</p>
    </div>
  </div>
);

const ErrorState = (props: { message: string; onRetry: () => void }) => (
  <div className="fade-in flex flex-col items-center justify-center gap-4 p-8 w-full">
    <p className="font-header text-text text-lg font-bold">The judge could not finish.</p>
    <p className="font-body text-sm text-text/50 text-center">{props.message}</p>
    <button type="button" onClick={props.onRetry} className="p-2.5 rounded-lg bg-primary text-background font-body text-xs font-bold transition-colors hover:bg-primary/90">Retry judging</button>
  </div>
);

const SearchShowdown = () => {
  const game = useGame();
  const { adjustCredits, applyUser } = useUser();
  const round = game.round;
  const bet = game.bet;
  const judgeResult = isSearchJudgeResult(game.judgeResult) ? game.judgeResult : null;
  const handleSettleRound = game.handleSettleRound;

  const [isLockingBet, setIsLockingBet] = React.useState(false);
  const [finished, setFinished] = React.useState<{ roundId: string; ids: string[] }>({ roundId: "", ids: [] });

  const input = judgeResult?.input ?? (isSearchInput(round.input_data) ? round.input_data : null);
  const finishedIds = finished.roundId === round.id ? finished.ids : [];

  const hasNewRound = round.id !== "" && game.latestRoundId !== "" && game.latestRoundId !== round.id;
  const isSelectionDisabled = bet.betLocked || round.isRoundComplete;
  const selectedAlgorithm = isSearchAlgorithmId(bet.selectedAlgorithm) ? bet.selectedAlgorithm : null;
  const selectedOption = getSearchAlgorithmOption(selectedAlgorithm);

  const handleAnimationFinish = React.useCallback((algorithmId: string) => {
    setFinished((previous) => {
      const ids = previous.roundId === round.id ? previous.ids : [];
      if (ids.includes(algorithmId)) return previous.roundId === round.id ? previous : { roundId: round.id, ids };
      return { roundId: round.id, ids: [...ids, algorithmId] };
    });
    handleSettleRound();
  }, [handleSettleRound, round.id]);

  const handleLockInBet = async () => {
    if (!selectedOption || !round.id || round.isRoundComplete || bet.betLocked || isLockingBet) return;

    setIsLockingBet(true);
    adjustCredits(-bet.selectedStake);
    try {
      const payload: PlaceBetPayload = { amount: bet.selectedStake, prediction: selectedOption.id, round_id: round.id };
      const response = await fetch(`/api/bet`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const resolve: PlaceBetApiResponse = await response.json();
      if (!resolve.success) throw new Error(resolve.data.message);
      game.handleBetPlaced(resolve.data.bet);
      if (resolve.data.user) applyUser(resolve.data.user);
    } catch (error) {
      console.log(error);
      adjustCredits(bet.selectedStake);
    } finally {
      setIsLockingBet(false);
    }
  };

  if (game.isRoundLoading || !input) return <Loading />;
  if (game.isJudging) return <Judging />;
  if (game.judgeError && !judgeResult) return <ErrorState message={game.judgeError} onRetry={game.retryJudge} />;

  const isLookups = input.metric === "lookups";
  const searchResults: readonly SearchAlgorithmResult[] = judgeResult?.algorithms ?? [];
  const results = new Map<SearchAlgorithmId, SearchAlgorithmResult>(searchResults.map((result) => [result.algorithm, result]));
  const metricValues = searchResults.map((r) => (isLookups ? r.visited_count : r.duration_ms));
  const minMetric = metricValues.length > 0 ? Math.min(...metricValues) : 0;
  const maxMetric = metricValues.length > 0 ? Math.max(...metricValues) : 1;
  const winnerOption = judgeResult ? getSearchAlgorithmOption(judgeResult.winner) : null;
  const targetNode = input.tree.find((node) => node.id === input.target_id);

  const mappedStakes = STAKE_AMOUNTS.map((stake) => (
    <button
      type="button"
      onClick={() => game.handleSelectedStake(stake)}
      disabled={isSelectionDisabled}
      tabIndex={isSelectionDisabled ? -1 : 0}
      key={stake}
      className={`p-2 rounded-md w-full text-xs font-bold font-mono transition-all duration-200 ${isSelectionDisabled ? "opacity-50" : ""} ${stake === bet.selectedStake ? "bg-secondary text-background" : "text-text bg-background border-text/20 border"}`}
    >
      {stake}
    </button>
  ));

  const algorithmCards = SEARCH_ALGORITHM_OPTIONS.map((option) => {
    const isSelected = option.id === selectedAlgorithm;
    const isWinner = judgeResult?.winner === option.id;
    const isWinnerRevealed = isWinner && finishedIds.includes(option.id);
    const result = results.get(option.id);
    const metricValue = result ? (isLookups ? result.visited_count : result.duration_ms) : 0;
    const range = Math.max(maxMetric - minMetric, 0.001);
    const normalized = result ? (metricValue - minMetric) / range : 0;
    const durationMs = result ? Math.round(1400 + normalized * 1000) : undefined;

    return (
      <div
        key={option.id}
        role="button"
        tabIndex={isSelectionDisabled ? -1 : 0}
        aria-pressed={isSelected}
        aria-disabled={isSelectionDisabled}
        onClick={() => { if (!isSelectionDisabled) game.handleSelect(option.id); }}
        onKeyDown={(event) => {
          if (isSelectionDisabled) return;
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); game.handleSelect(option.id); }
        }}
        className={`relative bg-background p-2 gap-2 border w-full rounded-lg flex flex-col items-start justify-between text-left transition-all duration-200 ${isWinnerRevealed ? "border-accent bg-accent/10" : isSelected ? "border-primary bg-primary/5 cursor-default" : "border-text/20 cursor-pointer"} ${isSelectionDisabled ? "cursor-default opacity-50" : ""}`}
      >
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-lg border-2 border-accent ${isWinnerRevealed ? "animate-pulse" : "invisible"}`} />
        <div className="flex flex-row items-center justify-between gap-2 text-nowrap w-full">
          <p className={`font-header font-medium ${isWinnerRevealed ? "text-accent" : "text-text"}`}>{option.label}</p>
          <p className="p-1 rounded-md bg-accent/20 font-mono text-accent">{option.multiplier}×</p>
        </div>

        <div className="w-full">
          <SearchAnimation
            key={`${round.id}-${option.id}`}
            tree={input.tree}
            rootId={input.root_id}
            targetId={input.target_id}
            frames={result?.frames}
            durationMs={durationMs}
            paused={!round.isRoundComplete}
            loop={false}
            onFinish={() => handleAnimationFinish(option.id)}
            doneColorClassName={isWinner ? "bg-accent" : "bg-[#A3FF12]"}
          />
        </div>

        <div className="w-full flex flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs text-text/40">{option.description}</p>
          {result && (
            <p className="font-mono text-[0.65rem] text-text/50">
              {isLookups ? `${result.visited_count} lookups` : `${result.duration_ms.toFixed(2)}ms`}
            </p>
          )}
        </div>
      </div>
    );
  });

  const canLockBet = !round.isRoundComplete && !bet.betLocked && !isLockingBet && round.id !== "";

  return (
    <div className="fade-in flex flex-col items-start justify-between gap-8 p-4 w-full h-auto">
      <div className="font-header flex flex-col gap-4 w-full">
        <p className="text-text font-bold text-2xl t:text-3xl l-s:text-4xl">
          Pick the <span className="text-primary">{isLookups ? "sharpest" : "fastest"}</span> search.
          <br />
          Stack your credits.
        </p>
        <p className="text-sm text-text/50 font-light l-s:text-base">
          {isLookups
            ? "Four algorithms. One binary tree. Back the one that finds the target in the fewest node lookups."
            : "Four algorithms. One binary tree. Back the one that finds the target node first."}
        </p>
        <div className="border border-text/30 w-fit p-1 rounded-md px-2">
          <p className="text-accent font-mono text-xs text-nowrap">Play credits only · no real money</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-3">
        <div className="w-full flex bg-surface p-4 rounded-xl border border-text/10 h-auto flex-col items-start justify-between gap-4 text-xs col-span-2">
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <div>
              <p className="font-header text-text text-lg font-bold">
                Round #{round.round_number || "—"} · {isLookups ? "Fewest Lookups" : "Fastest Time"}
              </p>
              <p className="font-body text-text/40">
                {judgeResult
                  ? `Winner: ${winnerOption?.label ?? judgeResult.winner}`
                  : `Binary tree · target node ${targetNode?.value ?? "?"} · ${isLookups ? "fewest lookups wins" : "fastest time wins"}`}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-text/10 bg-background px-2 py-1 font-mono text-[0.65rem] text-text/70 whitespace-nowrap">
              <span aria-hidden="true">🔥</span>
              <span>{game.streak} streak</span>
            </span>
          </div>

          <div className="items-start justify-start gap-2 w-full h-full grid grid-cols-1 l-s:grid-cols-2">
            {algorithmCards}
          </div>
        </div>

        <div className="w-full p-4 rounded-lg border border-text/10 bg-surface col-span-1 flex flex-col gap-4">
          <div className="bg-background p-2 rounded-md text-text font-mono w-full">
            <p className="text-center">{formatRoundTime(round.minutes, round.seconds)}</p>
          </div>

          {hasNewRound && (
            <Link href={`/indexia/${round.game_type}/${game.latestRoundId}`} className="fade-in w-full text-center p-2.5 rounded-lg bg-secondary text-background font-body text-xs font-bold transition-transform duration-200 hover:-translate-y-0.5">
              New round started · Play latest
            </Link>
          )}

          {judgeResult && game.settleError && (
            <div className="fade-in w-full p-2 rounded-md border border-red-500/40 bg-red-500/10 flex flex-col gap-2">
              <p className="font-body text-xs text-text/70">Bets could not be settled. {game.settleError}</p>
              <button type="button" onClick={game.retrySettle} disabled={game.isSettling} className="p-2 rounded-md bg-primary text-background font-body text-xs font-bold disabled:opacity-50">
                {game.isSettling ? "Retrying..." : "Retry settlement"}
              </button>
            </div>
          )}

          {selectedOption && (
            <div className="fade-in bg-background p-2 rounded-md border border-secondary flex flex-row items-center justify-between">
              <div>
                <p className="font-body text-sm text-text">{selectedOption.label}</p>
                <p className="font-body text-xs text-text/50">{selectedOption.description}</p>
              </div>
              <p className="font-mono text-accent text-sm">{selectedOption.multiplier}×</p>
            </div>
          )}

          <div className="w-full flex flex-col gap-2">
            <p className="font-header text-xs text-text/50 font-medium tracking-widest">STAKE</p>
            <div className="w-full flex flex-row gap-2">{mappedStakes}</div>
          </div>

          {selectedOption && (
            <div className="fade-in w-full p-2 rounded-md bg-background flex flex-col gap-4">
              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body">Stake</p>
                <p className="font-mono font-medium text-text">{bet.selectedStake}</p>
              </div>
              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body">Odds</p>
                <p className="font-mono font-medium text-accent">{selectedOption.multiplier}×</p>
              </div>
              <div className="w-full border border-text/20"></div>
              <div className="text-xs w-full flex flex-row items-start justify-between">
                <p className=" text-text/50 font-body font-medium">Potential win</p>
                <p className="font-mono font-medium text-primary text-lg">+{Math.round(bet.selectedStake * selectedOption.multiplier)}</p>
              </div>
            </div>
          )}

          {selectedOption && (
            <button
              type="button"
              onClick={handleLockInBet}
              disabled={!canLockBet}
              className={`p-3 rounded-lg font-bold font-body text-xs transition-all duration-200 ${canLockBet ? "bg-primary text-background hover:bg-primary/90" : "bg-primary/10 text-text/30 cursor-default"}`}
            >
              {bet.betLocked ? "Bet Locked" : isLockingBet ? "Locking..." : "Lock In Bet"}
            </button>
          )}

          <p className="text-[0.65rem] font-body text-text/50 text-center">
            All bets are final once locked in. No real money involved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SearchShowdown;
