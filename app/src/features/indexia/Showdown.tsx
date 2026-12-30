"use client";

import React from "react";
import PlayCreditsBadge from "@/components/global/PlayCreditsBadge";
import { getGameName } from "@/configs/game.config";
import { useGame } from "@/hooks/game.hook";
import BetPanel from "@/features/indexia/BetPanel";
import { ShowdownError, ShowdownJudging } from "@/features/indexia/ShowdownStates";
import StreakBadge from "@/features/indexia/StreakBadge";
import type { RaceResult, ShowdownProps } from "@/interfaces/showdown.interface";

const WINNER_REPLAY_MS = 1400;
// Near ties are too close to see, so the winner always gets a visible lead.
const MIN_LEAD_MS = 100;
const REPLAY_RANGE_MS = 900;

// Everything the games share: betting, replay timing, winner reveal and
// settlement. Each game supplies its copy, its metric and its animation.
const Showdown = <Input, Result extends RaceResult>(props: ShowdownProps<Input, Result>) => {
  const { options, results, getMetric, raceMs } = props;
  const game = useGame();
  const { round, bet } = game;

  const [finishedIds, setFinishedIds] = React.useState<string[]>([]);
  // Replays can end in the same tick, before the state above has updated.
  const finishedRef = React.useRef(new Set<string>());

  if (game.isJudging) return <ShowdownJudging message={props.judgingMessage} />;
  if (game.judgeError && !results) return <ShowdownError message={game.judgeError} onRetry={game.retryJudge} />;

  const { isSelectionDisabled } = bet;
  const selectedOption = options.find((option) => option.id === bet.selectedAlgorithm) ?? null;
  const winnerOption = options.find((option) => option.id === results?.winner);

  // The replays that have to end before the winner is shown.
  const decidingIds = (() => {
    if (!results) return [];
    return raceMs ? results.algorithms.map(({ algorithm }) => algorithm) : [results.winner];
  })();
  const isWinnerShown = results !== null && decidingIds.every((id) => finishedIds.includes(id));

  const metrics = getMetric ? (results?.algorithms.map(getMetric) ?? []) : [];
  const minMetric = Math.min(...metrics);
  const metricRange = Math.max(Math.max(...metrics) - minMetric, 0.001);
  const maxFrameCount = Math.max(1, ...(results?.algorithms.map(({ frames }) => frames.length) ?? []));

  const getReplayMs = (result: Result) => {
    if (raceMs) return Math.round((raceMs * result.frames.length) / maxFrameCount);
    if (!getMetric || result.algorithm === results?.winner) return WINNER_REPLAY_MS;

    const distance = (getMetric(result) - minMetric) / metricRange;

    return Math.round(WINNER_REPLAY_MS + MIN_LEAD_MS + distance * REPLAY_RANGE_MS);
  };

  const handleFinish = (algorithmId: string) => {
    if (!results) return;

    finishedRef.current.add(algorithmId);
    setFinishedIds([...finishedRef.current]);

    // Credits would give the result away, so settle once the winner is shown.
    const isLastDecider =
      decidingIds.includes(algorithmId) && decidingIds.every((id) => finishedRef.current.has(id));
    if (isLastDecider) game.handleSettleRound();
  };

  const roundSummary = (() => {
    if (isWinnerShown) return `Winner: ${winnerOption?.label ?? results.winner}`;
    if (results) return "Replaying the race...";
    return props.summary;
  })();

  const algorithmCards = options.map((option) => {
    const result = results?.algorithms.find(({ algorithm }) => algorithm === option.id);
    const isFinished = finishedIds.includes(option.id);
    const isSelected = option.id === selectedOption?.id;
    const isWinner = option.id === results?.winner;
    const isWinnerRevealed = isWinner && isWinnerShown;

    const animation = results && result ? (
      props.renderAnimation({
        input: results.input,
        result,
        durationMs: getReplayMs(result),
        isWinner,
        onFinish: () => handleFinish(option.id),
      })
    ) : (
      <div className="flex w-full aspect-3/1 items-center justify-center rounded-md border border-dashed border-text/10 bg-background/40 font-mono text-xs text-text/30">
        Revealed when betting closes
      </div>
    );

    return (
      <button
        type="button"
        key={option.id}
        aria-pressed={isSelected}
        disabled={isSelectionDisabled}
        onClick={() => game.handleSelect(option.id)}
        className={`relative bg-background p-2 gap-2 border w-full rounded-lg flex flex-col items-start justify-between text-left transition-all duration-200 ${isWinnerRevealed ? "border-accent bg-accent/10" : isSelected ? "border-primary bg-primary/5" : "border-text/20"} ${isSelectionDisabled || isSelected ? "cursor-default" : "cursor-pointer"} ${isSelectionDisabled && !results ? "opacity-50" : ""}`}
      >
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-lg border-2 border-accent ${isWinnerRevealed ? "animate-pulse" : "invisible"}`} />
        <div className="flex flex-row items-center justify-between gap-2 text-nowrap w-full">
          <p className={`font-header font-medium ${isWinnerRevealed ? "text-accent" : "text-text"}`}>{option.label}</p>
          <p className="p-1 rounded-md bg-accent/20 font-mono text-accent">{option.multiplier}×</p>
        </div>

        {animation}

        <div className="w-full flex flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs text-text/40">{option.description}</p>
          {result && isFinished && props.formatMetric && (
            <p className="font-mono text-xs text-text/50 text-nowrap">{props.formatMetric(result)}</p>
          )}
        </div>
      </button>
    );
  });

  return (
    <div className="fade-in flex flex-col items-start justify-between gap-8 p-4 w-full h-auto">
      <div className="font-header flex flex-col gap-4 w-full">
        <p className="text-text font-bold text-2xl t:text-3xl l-s:text-4xl">
          Pick the <span className="text-primary">{props.highlight}</span> {props.noun}.
          <br />
          Stack your credits.
        </p>
        <p className="text-sm text-text/50 font-light l-s:text-base">{props.description}</p>
        <PlayCreditsBadge />
      </div>

      <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-3">
        <div className="w-full flex bg-surface p-4 rounded-xl border border-text/10 h-auto flex-col items-start justify-between gap-4 text-xs t:col-span-2">
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <div>
              <p className="font-header text-text text-lg font-bold">
                Round #{round.round_number || "—"} · {getGameName(round.game_type)}
              </p>
              <p className="font-body text-text/40">{roundSummary}</p>
            </div>

            <StreakBadge streak={game.streak} />
          </div>

          <div className="content-start gap-2 w-full h-full grid grid-cols-1 l-s:grid-cols-2">
            {algorithmCards}
          </div>
        </div>

        <BetPanel selectedOption={selectedOption} />
      </div>
    </div>
  );
};

export default Showdown;
