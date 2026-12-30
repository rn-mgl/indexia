import GridLabels from "@/components/visualization/GridLabels";
import { GRID_LABEL_SPACE } from "@/configs/visualization.config";
import type { BoardProps } from "@/interfaces/visualization.interface";
import { toCellCenter } from "@/utils/grid.util";

const FleetBoard = (props: BoardProps<"fleet">) => {
  const { input, frame, compact } = props;
  const { cols, rows, ships } = input;
  const shipCells = new Set(ships.flat());
  const lastShot = frame.last_index === null ? null : toCellCenter(frame.last_index, cols);
  const margin = compact ? 0 : GRID_LABEL_SPACE;

  const getCellColor = (index: number) => {
    if (frame.sunk_indices.includes(index)) return "fill-danger";
    if (frame.hit_indices.includes(index)) return "fill-accent";
    return shipCells.has(index) ? "fill-muted" : "fill-secondary/10";
  };

  return (
    <svg
      className="h-full w-full"
      viewBox={`${-margin} ${-margin} ${cols + margin} ${rows + margin}`}
      role="img"
      aria-label="Shots fired at a hidden fleet"
    >
      {!compact && (
        <GridLabels cols={cols} rows={rows} space={GRID_LABEL_SPACE} nameColumn={(col) => String.fromCharCode(65 + col)} />
      )}
      {Array.from({ length: cols * rows }, (_, index) => (
        <rect
          key={index}
          x={(index % cols) + 0.03}
          y={Math.floor(index / cols) + 0.03}
          width={0.94}
          height={0.94}
          rx={0.1}
          className={`transition-colors duration-300 ${getCellColor(index)}`}
        />
      ))}
      {frame.miss_indices.map((index) => {
        const { x, y } = toCellCenter(index, cols);
        return <circle key={index} cx={x} cy={y} r={0.14} className="appear fill-text/50" />;
      })}
      {lastShot && (
        <circle
          r={0.36}
          fill="none"
          strokeWidth={0.1}
          className="stroke-text transition-transform duration-300 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translate(${lastShot.x}px, ${lastShot.y}px)` }}
        />
      )}
    </svg>
  );
};

export default FleetBoard;
