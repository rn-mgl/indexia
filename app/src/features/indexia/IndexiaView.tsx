"use client";

import { useGame } from "@/hooks/game.hook";
import FleetShowdown from "@/features/indexia/FleetShowdown";
import GameShell from "@/features/indexia/GameShell";
import MazeShowdown from "@/features/indexia/MazeShowdown";
import RouteShowdown from "@/features/indexia/RouteShowdown";
import SearchShowdown from "@/features/indexia/SearchShowdown";
import ShowdownMissing from "@/features/indexia/ShowdownMissing";
import { ShowdownLoading } from "@/features/indexia/ShowdownStates";
import SnakeShowdown from "@/features/indexia/SnakeShowdown";
import SortShowdown from "@/features/indexia/SortShowdown";
import TilesShowdown from "@/features/indexia/TilesShowdown";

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
      case "snake_pit":
        return <SnakeShowdown key={round.id} />;
      case "sink_the_fleet":
        return <FleetShowdown key={round.id} />;
      case "tiles_2048":
        return <TilesShowdown key={round.id} />;
      case "road_trip":
        return <RouteShowdown key={round.id} />;
      default:
        return round.id ? <ShowdownMissing /> : <ShowdownLoading />;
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
