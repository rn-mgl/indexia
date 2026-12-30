import { TILES_BOARD_SIZE } from "@/configs/tiles.config";
import type { BoardProps } from "@/interfaces/visualization.interface";
import { getFontSize, getTileColor } from "@/utils/tiles.util";

const TilesBoard = (props: BoardProps<"tiles">) => {
  const { tiles, score } = props.frame;
  // Kept in id order so no element is moved in the page while it slides.
  const ordered = [...tiles].sort((a, b) => a.id - b.id);

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${TILES_BOARD_SIZE} ${TILES_BOARD_SIZE}`} role="img" aria-label={`2048 board with a score of ${score}`}>
      {Array.from({ length: TILES_BOARD_SIZE ** 2 }, (_, cell) => (
        <rect
          key={cell}
          x={(cell % TILES_BOARD_SIZE) + 0.05}
          y={Math.floor(cell / TILES_BOARD_SIZE) + 0.05}
          width={0.9}
          height={0.9}
          rx={0.1}
          className="fill-surface"
        />
      ))}
      {ordered.map(({ id, cell, value, merged }) => {
        const color = getTileColor(value);

        return (
          <g
            key={id}
            opacity={merged ? 0 : 1}
            className="transition-all duration-300 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translate(${cell % TILES_BOARD_SIZE}px, ${Math.floor(cell / TILES_BOARD_SIZE)}px)` }}
          >
            {/* Only new tiles are new elements, so only they fade in. */}
            <g className="appear-late">
              <rect x={0.05} y={0.05} width={0.9} height={0.9} rx={0.1} className={`transition-colors duration-300 ${color.tile}`} />
              <text
                x={0.5}
                y={0.5}
                fontSize={getFontSize(value)}
                textAnchor="middle"
                dominantBaseline="central"
                className={`font-mono font-bold ${color.text}`}
              >
                {value}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};

export default TilesBoard;
