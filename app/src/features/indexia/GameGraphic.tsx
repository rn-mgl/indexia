import React from "react";
import FleetAnimation from "@/components/fleet/FleetAnimation";
import MazeAnimation from "@/components/maze/MazeAnimation";
import RouteAnimation from "@/components/route/RouteAnimation";
import SearchAnimation from "@/components/search/SearchAnimation";
import SnakeAnimation from "@/components/snake/SnakeAnimation";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import TilesAnimation from "@/components/tiles/TilesAnimation";
import {
  PREVIEW_FLEET_FRAMES,
  PREVIEW_FLEET_SHIPS,
  PREVIEW_LOOKUPS_TREE,
  PREVIEW_LOOKUPS_TREE_FRAMES,
  PREVIEW_ROUTE_CITIES,
  PREVIEW_ROUTE_FRAMES,
  PREVIEW_SNAKE_FRAMES,
  PREVIEW_SORTING_FRAMES,
  PREVIEW_STEPS_MAZE,
  PREVIEW_TILES_FRAMES,
  PREVIEW_TIME_MAZE,
  PREVIEW_TIME_TREE,
  PREVIEW_TIME_TREE_FRAMES,
} from "@/configs/preview.config";
import type { GameGraphicProps, GraphicBadgeProps, GraphicCountProps } from "@/interfaces/game.interface";

const Badge = (props: React.PropsWithChildren<GraphicBadgeProps>) => (
  <div className="absolute left-0 top-0 flex flex-col items-center py-1 font-mono text-accent">
    {props.children}
    <span className="text-xs text-text/50">{props.label}</span>
  </div>
);

const Stopwatch = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="14" r="8" />
    <path d="M12 14l3-4M12 6V3M9 3h6M18.5 7.5L20 6" />
  </svg>
);

const Count = (props: GraphicCountProps) => <span className="text-xl font-bold leading-6">{props.value}</span>;

const GameGraphic = (props: GameGraphicProps) => {
  switch (props.gameId) {
    case "sorting_showdown":
      return <SortingAnimation frames={PREVIEW_SORTING_FRAMES} />;
    case "binary_tree_search_time":
      return (
        <div className="relative">
          <SearchAnimation tree={PREVIEW_TIME_TREE} rootId="n1" targetId="n10" frames={PREVIEW_TIME_TREE_FRAMES} showValues={false} />
          <Badge label="time"><Stopwatch /></Badge>
        </div>
      );
    case "binary_tree_search_lookups":
      return (
        <div className="relative">
          <SearchAnimation tree={PREVIEW_LOOKUPS_TREE} rootId="n1" targetId="n6" frames={PREVIEW_LOOKUPS_TREE_FRAMES} showValues={false} />
          <Badge label="lookups"><Count value={PREVIEW_LOOKUPS_TREE_FRAMES[0].visited_ids.length} /></Badge>
        </div>
      );
    case "maze_pathfinding_time":
      return (
        <div className="relative">
          <MazeAnimation {...PREVIEW_TIME_MAZE} className="aspect-3/1" />
          <Badge label="time"><Stopwatch /></Badge>
        </div>
      );
    case "maze_pathfinding_steps":
      return (
        <div className="relative">
          <MazeAnimation {...PREVIEW_STEPS_MAZE} className="aspect-3/1" />
          <Badge label="cells"><Count value={PREVIEW_STEPS_MAZE.frames[0].visited_indices.length} /></Badge>
        </div>
      );
    case "snake_pit":
      return <SnakeAnimation cols={14} rows={6} frames={PREVIEW_SNAKE_FRAMES} showStats={false} className="aspect-3/1" />;
    case "sink_the_fleet":
      return (
        <FleetAnimation cols={16} rows={8} ships={PREVIEW_FLEET_SHIPS} frames={PREVIEW_FLEET_FRAMES} showStats={false} className="aspect-3/1" />
      );
    case "tiles_2048":
      return <TilesAnimation frames={PREVIEW_TILES_FRAMES} showStats={false} className="aspect-3/1" />;
    case "road_trip":
      return <RouteAnimation cities={PREVIEW_ROUTE_CITIES} frames={PREVIEW_ROUTE_FRAMES} showStats={false} className="aspect-3/1" />;
    default:
      return null;
  }
};

export default GameGraphic;
