"use client";

import { useGame } from "@/hooks/game.hook";
import GameShell from "@/features/indexia/GameShell";
import MazeShowdown from "@/features/indexia/MazeShowdown";
import SearchShowdown from "@/features/indexia/SearchShowdown";
import { ShowdownLoading } from "@/features/indexia/ShowdownStates";
import SortShowdown from "@/features/indexia/SortShowdown";

const IndexiaView = () => {
  const { round } = useGame();

  // Keyed by round so replay state never carries over to the next one.
  const content = (() => {
    switch (round.game_type) {
      case "sorting_showdown":
        return <SortShowdown key={round.id} />;
      case "binary_tree_search_time":
      case "binary_tree_search_lookups":
        return <SearchShowdown key={round.id} />;
      case "maze_pathfinding_time":
      case "maze_pathfinding_steps":
        return <MazeShowdown key={round.id} />;
      default:
        return <ShowdownLoading />;
    }
  })();

  return (
    <GameShell>
      <div className="flex flex-col items-start justify-between gap-8 p-4 w-full h-auto">
        {content}
      </div>
    </GameShell>
  );
};

export default IndexiaView;
