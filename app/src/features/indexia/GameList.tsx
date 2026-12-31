"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { GAMES } from "@/configs/game.config";
import GameGraphic from "@/features/indexia/GameGraphic";
import GameShell from "@/features/indexia/GameShell";
import StreakBadge from "@/features/indexia/StreakBadge";
import ApiError from "@/libs/api.lib";
import { getErrorMessage } from "@/utils/api.util";
import { fetchLatestRound, getRoundPath, isRoundInCurrentWindow } from "@/utils/round.util";
import { fetchStreak } from "@/utils/streak.util";

const GameList = () => {
  const router = useRouter();

  const [isNavigating, startTransition] = React.useTransition();
  const [enteringGameId, setEnteringGameId] = React.useState("");
  const [error, setError] = React.useState("");
  const [streaks, setStreaks] = React.useState<Record<string, number | null>>({});

  const isBusy = enteringGameId !== "" || isNavigating;

  React.useEffect(() => {
    let ignore = false;

    const loadStreaks = async () => {
      const entries = await Promise.all(
        GAMES.map(async (game) => {
          try {
            return [game.id, await fetchStreak(game.id)] as const;
          } catch (error) {
            console.log(error);
            return [game.id, null] as const;
          }
        }),
      );

      if (ignore) return;

      setStreaks(Object.fromEntries(entries));
    };

    loadStreaks();

    return () => {
      ignore = true;
    };
  }, []);

  const handleEnterGame = async (gameId: string) => {
    if (isBusy) return;

    setEnteringGameId(gameId);
    setError("");

    try {
      const latestRound = await fetchLatestRound(gameId);

      if (!isRoundInCurrentWindow(latestRound.created_at)) {
        throw new ApiError("The current round has ended. Wait for the next one.", 409);
      }

      startTransition(() => {
        router.push(getRoundPath(gameId, latestRound.id));
      });
    } catch (error) {
      const message = getErrorMessage(error, "Unable to enter game.");

      setEnteringGameId("");
      setError(message);
    }
  };

  const gameCards = GAMES.map((game) => {
    const isEntering = enteringGameId === game.id;
    const streak = streaks[game.id] ?? null;

    return (
      <button
        type="button"
        key={game.id}
        onClick={() => handleEnterGame(game.id)}
        disabled={isBusy}
        aria-busy={isEntering}
        className={`w-full text-left bg-surface border rounded-xl p-3 flex flex-col gap-3 transition-all duration-200 ${isEntering ? "border-accent/50" : "border-text/10 enabled:hover:border-primary/50"} enabled:hover:-translate-y-0.5 disabled:cursor-default`}
      >
        <div className="flex flex-row items-start justify-between gap-3">
          <p className="font-header font-bold text-lg text-text">{game.name}</p>

          <StreakBadge streak={streak} />
        </div>

        <div className="relative w-full overflow-hidden p-2 rounded-lg bg-background">
          <GameGraphic gameId={game.id} />

          {isEntering && (
            <div
              role="status"
              className="fade-in absolute inset-0 flex items-center justify-center gap-2 bg-background/85 font-mono text-xs text-accent"
            >
              <span className="h-3 w-3 rounded-full border-2 border-accent border-t-transparent animate-spin" />
              Finding current round...
            </div>
          )}
        </div>

        <p className="font-body text-sm text-text/50">{game.description}</p>
      </button>
    );
  });

  return (
    <GameShell showTabs>
      <div className="flex flex-col items-start justify-start gap-4 p-4 w-full h-auto">
        <div>
          <p className="font-header text-text text-2xl font-bold">Games</p>
          <p className="font-body text-sm text-text/50">
            Pick a game and jump into the current round.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-2 l-s:grid-cols-3">
          {gameCards}
        </div>

        {error && (
          <p
            role="alert"
            className="fade-in font-body text-xs text-danger"
          >
            {error}
          </p>
        )}
      </div>
    </GameShell>
  );
};

export default GameList;
