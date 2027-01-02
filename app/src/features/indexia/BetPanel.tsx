"use client";

import Link from "next/link";
import BusyLabel from "@/components/form/BusyLabel";
import { STAKE_AMOUNTS } from "@/configs/bet.config";
import { useGame } from "@/hooks/game.hook";
import { useSubmit } from "@/hooks/submit.hook";
import { useUser } from "@/hooks/user.hook";
import type { BetPanelProps } from "@/interfaces/game.interface";
import { formatNet } from "@/utils/activity.util";
import { getErrorMessage } from "@/utils/api.util";
import { fetchRoundBet, placeBet } from "@/utils/bet.util";
import { formatRoundTime, getRoundPath } from "@/utils/round.util";
import { notify } from "@/utils/toast.util";

const BetPanel = (props: BetPanelProps) => {
  const { selectedOption } = props;
  const game = useGame();
  const { adjustCredits, animateCreditsTo } = useUser();
  const { submit } = useSubmit();
  const { round, bet } = game;
  const { isSelectionDisabled } = bet;

  const hasNewRound = round.isRoundComplete && game.latestRoundId !== round.id;
  const canLockBet = !isSelectionDisabled;

  const handleLockInBet = () =>
    submit(async () => {
      if (!selectedOption || !canLockBet) return;

      game.handleLocking(true);
      adjustCredits(-bet.selectedStake);
      try {
        const placed = await placeBet({ amount: bet.selectedStake, prediction: selectedOption.id, round_id: round.id });
        game.handleBetPlaced(placed.bet);
        animateCreditsTo(placed.user.credits);
      } catch (error) {
        console.log(error);

        // The bet may have gone through even though the reply never arrived.
        const savedBet = await fetchRoundBet(round.id).catch(() => null);
        if (savedBet) return game.handleBetPlaced(savedBet);

        adjustCredits(bet.selectedStake);
        notify.error({
          title: "Bet not placed",
          message: getErrorMessage(error, "Unable to place your bet."),
        });
      } finally {
        game.handleLocking(false);
      }
    });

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

  const details = [
    { label: "Stake", value: bet.selectedStake, color: "text-text" },
    // Odds change over time, so a paid round only shows what it really paid.
    ...(bet.payout === null
      ? [{ label: "Odds", value: `${selectedOption?.multiplier}×`, color: "text-accent" }]
      : []),
  ];

  const betDetails = details.map((detail) => (
    <div key={detail.label} className="text-xs w-full flex flex-row items-start justify-between">
      <p className="text-text/50 font-body">{detail.label}</p>
      <p className={`font-mono font-medium ${detail.color}`}>{detail.value}</p>
    </div>
  ));

  return (
    <div className="w-full p-4 rounded-lg border border-text/10 bg-surface col-span-1 flex flex-col gap-4">
      <div className="bg-background p-2 rounded-md text-text font-mono w-full">
        <p className="text-center">{formatRoundTime(round.secondsLeft)}</p>
      </div>

      {hasNewRound && (
        <Link href={getRoundPath(round.game_type, game.latestRoundId)} className="fade-in w-full text-center p-2.5 rounded-lg bg-secondary text-background font-body text-xs font-bold transition-transform duration-200 hover:-translate-y-0.5">
          New round started · Play latest
        </Link>
      )}

      {game.settleError && (
        <div className="fade-in w-full p-2 rounded-md border border-danger/40 bg-danger/10 flex flex-col gap-2">
          <p className="font-body text-xs text-text/70">Bets could not be settled. {game.settleError}</p>
          <button type="button" onClick={game.handleSettleRound} disabled={game.isSettling} className="p-2 rounded-md bg-primary text-background font-body text-xs font-bold disabled:opacity-50">
            <BusyLabel isBusy={game.isSettling} label="Retry settlement" busyLabel="Retrying" />
          </button>
        </div>
      )}

      {selectedOption && (
        <div className="fade-in bg-background p-2 rounded-md border border-secondary flex flex-row items-center justify-between">
          <div>
            <p className="font-body text-sm text-text">{selectedOption.label}</p>
            <p className="font-body text-xs text-text/50">{selectedOption.description}</p>
          </div>
          {bet.payout === null && <p className="font-mono text-accent text-sm">{selectedOption.multiplier}×</p>}
        </div>
      )}

      <div className="w-full flex flex-col gap-2">
        <p className="font-header text-xs text-text/50 font-medium tracking-widest">STAKE</p>
        <div className="w-full flex flex-row gap-2">{mappedStakes}</div>
      </div>

      {selectedOption && (
        <div className="fade-in w-full p-2 rounded-md bg-background flex flex-col gap-4">
          {betDetails}
          <div className="w-full border border-text/20"></div>
          <div className="text-xs w-full flex flex-row items-start justify-between">
            <p className="text-text/50 font-body font-medium">{bet.payout === null ? "Potential win" : "Paid out"}</p>
            <p className="font-mono font-medium text-primary text-lg">{formatNet(bet.payout ?? Math.round(bet.selectedStake * selectedOption.multiplier))}</p>
          </div>
        </div>
      )}

      {selectedOption && (
        <button
          type="button"
          onClick={handleLockInBet}
          disabled={!canLockBet}
          aria-live="polite"
          className={`p-3 rounded-lg font-bold font-body text-xs transition-all duration-200 ${canLockBet ? "bg-primary text-background hover:bg-primary/90" : bet.isLocking ? "bg-primary/80 text-background" : "bg-primary/10 text-text/30 cursor-default"}`}
        >
          <BusyLabel isBusy={bet.isLocking} label={bet.betLocked ? "Bet Locked" : "Lock In Bet"} busyLabel="Locking in" />
        </button>
      )}

      <p className="text-xs font-body text-text/50 text-center">
        All bets are final once locked in. No real money involved.
      </p>
    </div>
  );
};

export default BetPanel;
