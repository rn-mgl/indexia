import type { BoardProps } from "@/interfaces/visualization.interface";
import { toCellCenter } from "@/utils/grid.util";

const SnakeBoard = (props: BoardProps<"snake">) => {
  const { cols, rows } = props.input;
  const { body_indices: body, food_index, alive } = props.frame;
  const food = food_index === null ? null : toCellCenter(food_index, cols);

  // The tail is drawn first, so the head ends up on top.
  const segments = body
    .map((cell, position) => ({ position, ...toCellCenter(cell, cols) }))
    .reverse();

  const getColor = (position: number) => {
    if (!alive) return "fill-danger";
    return position === 0 ? "fill-secondary" : "fill-primary";
  };

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${cols} ${rows}`} role="img" aria-label={`Snake with a length of ${body.length}`}>
      {Array.from({ length: cols * rows }, (_, index) => (
        <rect
          key={index}
          x={(index % cols) + 0.03}
          y={Math.floor(index / cols) + 0.03}
          width={0.94}
          height={0.94}
          rx={0.1}
          className="fill-surface"
        />
      ))}
      {food && <circle key={food_index} cx={food.x} cy={food.y} r={0.28} className="appear fill-accent" />}
      {segments.map(({ position, x, y }) => (
        <rect
          key={position}
          x={-0.45}
          y={-0.45}
          width={0.9}
          height={0.9}
          rx={0.26}
          // Fades toward the tail, so the direction is clear when it folds up.
          opacity={1 - (position / body.length) * 0.6}
          className={`transition-all duration-300 ease-in-out motion-reduce:transition-none ${getColor(position)}`}
          style={{ transform: `translate(${x}px, ${y}px)` }}
        />
      ))}
    </svg>
  );
};

export default SnakeBoard;
