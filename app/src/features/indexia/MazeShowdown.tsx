"use client";

import MazeAnimation from "@/components/maze/MazeAnimation";
import { MAZE_ALGORITHM_OPTIONS } from "@/configs/maze.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";
import { formatDuration } from "@/utils/round.util";

const MazeShowdown = () => {
  const { round, results } = useGame();

  const isSteps = round.game_type === "maze_pathfinding_steps";
  const isMazeResult =
    results?.game_type === "maze_pathfinding_time" || results?.game_type === "maze_pathfinding_steps";

  return (
    <Showdown
      options={MAZE_ALGORITHM_OPTIONS[isSteps ? "steps" : "time"]}
      results={isMazeResult ? results : null}
      highlight={isSteps ? "sharpest" : "fastest"}
      noun="escape"
      description={
        isSteps
          ? "Four pathfinders. One maze. Back the one that reaches the goal exploring the fewest cells."
          : "Four pathfinders. One maze. Back the one that reaches the goal in the least time."
      }
      summary={isSteps ? "Fewest cells explored wins" : "Fastest time wins"}
      judgingMessage="Sending every pathfinder through the same maze."
      getMetric={(result) => (isSteps ? result.visited_count : result.duration_ms)}
      formatMetric={(result) => (isSteps ? `${result.visited_count} cells` : formatDuration(result.duration_ms))}
      renderAnimation={({ input, result, durationMs, isWinner, onFinish }) => (
        <MazeAnimation
          cols={input.cols}
          rows={input.rows}
          walls={input.walls}
          startIndex={input.start_index}
          goalIndex={input.goal_index}
          frames={result.frames}
          durationMs={durationMs}
          onFinish={onFinish}
          doneColorClassName={isWinner ? "fill-accent" : "fill-primary"}
        />
      )}
    />
  );
};

export default MazeShowdown;
