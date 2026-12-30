import FleetBoard from "@/components/visualization/FleetBoard";
import MazeBoard from "@/components/visualization/MazeBoard";
import RouteBoard from "@/components/visualization/RouteBoard";
import SearchBoard from "@/components/visualization/SearchBoard";
import SnakeBoard from "@/components/visualization/SnakeBoard";
import SortingBoard from "@/components/visualization/SortingBoard";
import TilesBoard from "@/components/visualization/TilesBoard";
import type { VisualScene } from "@/interfaces/visualization.interface";

const VisualBoard = (props: { scene: VisualScene; algorithm: string; compact?: boolean }) => {
  const { scene, algorithm, compact } = props;

  switch (scene.family) {
    case "sorting":
      return <SortingBoard {...scene} compact={compact} />;
    case "search":
      return <SearchBoard {...scene} compact={compact} showCosts={algorithm === "dijkstra"} />;
    case "maze":
      return <MazeBoard {...scene} compact={compact} />;
    case "snake":
      return <SnakeBoard {...scene} compact={compact} />;
    case "fleet":
      return <FleetBoard {...scene} compact={compact} />;
    case "tiles":
      return <TilesBoard {...scene} compact={compact} />;
    case "route":
      return <RouteBoard {...scene} compact={compact} />;
  }
};

export default VisualBoard;
