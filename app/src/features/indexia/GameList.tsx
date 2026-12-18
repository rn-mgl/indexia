"use client";

import React from "react";
import { useRouter } from "next/navigation";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import { GAMES } from "@/configs/game.config";
import Header from "@/features/indexia/Header";
import { fetchLatestRound, isRoundInCurrentWindow } from "@/utils/round.util";
import { fetchStreak } from "@/utils/streak.util";

const GameGraphic = (props: { gameId: string }) => {
  if (props.gameId === "sorting_showdown") {
    return <SortingAnimation algorithm="quick_sort" paused loop={false} />;
  }

  return null;
};

const GameList = () => {
  const router = useRouter();

  const [isNavigating, startTransition] = React.useTransition();
  const [enteringGameId, setEnteringGameId] = React.useState("");
  const [error, setError] = React.useState("");
  const [streaks, setStreaks] = React.useState<Record<string, number>>({});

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
            return [game.id, 0] as const;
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
      const latestRound = await fetchLatestRound();

      if (!isRoundInCurrentWindow(latestRound.created_at)) {
        throw new Error("The current round has ended. Wait for the next one.");
      }

      startTransition(() => {
        router.push(`/indexia/${gameId}/${latestRound.id}`);
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to enter game.";

      setEnteringGameId("");
      setError(message);
    }
  };

  const gameCards = GAMES.map((game) => {
    const isEntering = enteringGameId === game.id;
    const streak = streaks[game.id] ?? 0;

    return (
      <button
        type="button"
        key={game.id}
        onClick={() => handleEnterGame(game.id)}
        disabled={isBusy}
        aria-busy={isEntering}
        className="w-full text-left bg-surface border border-text/10 rounded-xl p-4 flex flex-col gap-4 transition-all duration-200 hover:border-primary/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
      >
        <div className="flex flex-row items-start justify-between gap-3">
          <p className="font-header font-bold text-lg text-text">{game.name}</p>

          <span className="inline-flex items-center gap-1 rounded-full border border-text/10 bg-background px-2 py-1 font-mono text-[0.65rem] text-text/70 whitespace-nowrap">
            <span aria-hidden="true">🔥</span>
            <span>{streak} streak</span>
          </span>
        </div>

        <div className="w-full p-3 rounded-lg bg-background">
          <GameGraphic gameId={game.id} />
        </div>

        <p className="font-body text-sm text-text/50">{game.description}</p>

        <div className="min-h-4">
          {isEntering && (
            <p className="fade-in font-mono text-xs text-accent flex flex-row items-center gap-2">
              <span className="h-3 w-3 rounded-full border-2 border-accent border-t-transparent animate-spin" />
              Finding current round...
            </p>
          )}
        </div>
      </button>
    );
  });

  return (
    <div className="flex flex-col items-center justify-start w-full h-full">
      <div className="w-full h-full flex flex-col items-center justify-start">
        <div className="w-full h-full max-w-(--breakpoint-l-s) flex flex-col items-center justify-start relative">
          <div className="aspect-square w-full max-w-96 bg-surface rounded-full absolute blur-3xl -z-10"></div>

          <Header />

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
                className="fade-in font-body text-xs text-primary"
              >
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="aspect-square w-full max-w-72 bg-primary/5 rounded-full bottom-0 right-0 absolute blur-3xl -z-10"></div>
      </div>
    </div>
  );
};

export default GameList;
