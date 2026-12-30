import type { BoardProps } from "@/interfaces/visualization.interface";
import { nameRoads } from "@/utils/cities.util";

const RouteBoard = (props: BoardProps<"route">) => {
  const { input, frame, previous, compact } = props;
  const { cities } = input;
  const oldRoads = new Set(nameRoads(previous?.edges ?? frame.edges).map(({ key }) => key));

  return (
    <svg className="h-full w-full" viewBox="-4 -4 108 58" role="img" aria-label={`Map with ${cities.length} cities`}>
      {nameRoads(frame.edges).map(({ key, from, to }) => (
        <line
          key={key}
          x1={cities[from].x}
          y1={cities[from].y}
          x2={cities[to].x}
          y2={cities[to].y}
          strokeWidth={0.9}
          strokeLinecap="round"
          className={`appear transition-colors duration-300 ${oldRoads.has(key) ? "stroke-primary" : "stroke-secondary"}`}
        />
      ))}
      {cities.map(({ x, y }, index) => (
        <g key={index}>
          <circle cx={x} cy={y} r={compact ? 1.8 : 2.6} className={index === 0 ? "fill-accent" : "fill-text"} />
          {!compact && (
            <text x={x} y={y} fontSize={3} textAnchor="middle" dominantBaseline="central" className="fill-background font-mono font-bold">
              {String.fromCharCode(65 + index)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

export default RouteBoard;
