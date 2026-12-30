import { GRID_LABEL_SPACE } from "@/configs/visualization.config";
import GridLabels from "@/components/visualization/GridLabels";
import type { BoardProps } from "@/interfaces/visualization.interface";
import { toCellCenter } from "@/utils/grid.util";

const MazeBoard = (props: BoardProps<"maze">) => {
  const { cols, rows, walls, start_index, goal_index } = props.input;
  const { current_index, frontier_indices, visited_indices, path_indices, found } = props.frame;

  const wallCells = new Set(walls);
  const frontier = new Set(frontier_indices);
  const visited = new Set(visited_indices);
  const path = new Set(path_indices);

  const getCellColor = (index: number) => {
    if (wallCells.has(index)) return "fill-text/15";
    if (found && path.has(index)) return "fill-primary";
    if (index === current_index) return "fill-secondary";
    if (visited.has(index)) return path.has(index) ? "fill-primary/70" : "fill-primary/25";
    return frontier.has(index) ? "fill-secondary/40" : "fill-transparent";
  };

  const margin = props.compact ? 0 : GRID_LABEL_SPACE;
  const start = toCellCenter(start_index, cols);
  const goal = toCellCenter(goal_index, cols);

  return (
    <svg className="h-full w-full" viewBox={`${-margin} ${-margin} ${cols + margin} ${rows + margin}`} role="img" aria-label="Maze with a start and a goal">
      {!props.compact && <GridLabels cols={cols} rows={rows} space={GRID_LABEL_SPACE} nameColumn={(col) => `${col + 1}`} />}
      {Array.from({ length: cols * rows }, (_, index) => (
        <rect
          key={index}
          x={(index % cols) + 0.03}
          y={Math.floor(index / cols) + 0.03}
          width={0.94}
          height={0.94}
          rx={0.12}
          className={`transition-colors duration-300 ${getCellColor(index)}`}
        />
      ))}
      <g className="stroke-background" strokeWidth={0.1}>
        <circle cx={start.x} cy={start.y} r={0.3} className="fill-text" />
        <circle cx={goal.x} cy={goal.y} r={0.3} className="fill-accent" />
      </g>
    </svg>
  );
};

export default MazeBoard;
