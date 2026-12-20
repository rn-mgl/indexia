"use client";

import React from "react";
import { useRouter } from "next/navigation";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import SearchAnimation from "@/components/search/SearchAnimation";
import { GAMES } from "@/configs/game.config";
import Header from "@/features/indexia/Header";
import type { SearchFrame, SearchTreeNode } from "@/interfaces/search.interface";
import { fetchLatestRound, isRoundInCurrentWindow } from "@/utils/round.util";
import { fetchStreak } from "@/utils/streak.util";

const PREVIEW_TREE: readonly SearchTreeNode[] = [
  { id: "n1", value: 8, left_id: "n2", right_id: "n3", weight_left: 1, weight_right: 1 },
  { id: "n2", value: 4, left_id: "n4", right_id: "n5", weight_left: 1, weight_right: 1 },
  { id: "n3", value: 12, left_id: "n6", right_id: "n7", weight_left: 1, weight_right: 1 },
  { id: "n4", value: 2, left_id: null, right_id: null, weight_left: 1, weight_right: 1 },
  { id: "n5", value: 6, left_id: null, right_id: null, weight_left: 1, weight_right: 1 },
  { id: "n6", value: 10, left_id: null, right_id: null, weight_left: 1, weight_right: 1 },
  { id: "n7", value: 14, left_id: null, right_id: null, weight_left: 1, weight_right: 1 },
];

const PREVIEW_FRAMES: readonly SearchFrame[] = [
  { current_id: "n1", frontier_ids: ["n2", "n3"], visited_ids: ["n1"], path_ids: ["n1"], found: false },
  { current_id: "n3", frontier_ids: ["n2", "n6", "n7"], visited_ids: ["n1", "n3"], path_ids: ["n1", "n3"], found: false },
  { current_id: "n6", frontier_ids: ["n2", "n7"], visited_ids: ["n1", "n3", "n6"], path_ids: ["n1", "n3", "n6"], found: true },
];

const GameGraphic = (props: { gameId: string }) => {
  switch (props.gameId) {
    case "sorting_showdown":
      return <SortingAnimation algorithm="quick_sort" paused loop={false} />;
    case "binary_tree_search_time":
    case "binary_tree_search_lookups":
      return (
        <SearchAnimation
          tree={PREVIEW_TREE}
          rootId="n1"
          targetId="n6"
          frames={PREVIEW_FRAMES}
          paused
          showValues={false}
        />
      );
    default:
      return null;
  }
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
      const latestRound = await fetchLatestRound(gameId);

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
        className="w-full text-left bg-surface border border-text/10 rounded-xl p-3 flex flex-col gap-3 transition-all duration-200 hover:border-primary/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
      >
        <div className="flex flex-row items-start justify-between gap-3">
          <p className="font-header font-bold text-lg text-text">{game.name}</p>

          <span className="inline-flex items-center gap-1 rounded-full border border-text/10 bg-background px-2 py-1 font-mono text-[0.65rem] text-text/70 whitespace-nowrap">
            <span aria-hidden="true">🔥</span>
            <span>{streak} streak</span>
          </span>
        </div>

        <div className="w-full p-2 rounded-lg bg-background">
          <GameGraphic gameId={game.id} />
        </div>

        <p className="font-body text-sm text-text/50">{game.description}</p>

        {isEntering ? (
          <p className="fade-in font-mono text-xs text-accent flex flex-row items-center gap-2 min-h-4">
            <span className="h-3 w-3 rounded-full border-2 border-accent border-t-transparent animate-spin" />
            Finding current round...
          </p>
        ) : null}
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
