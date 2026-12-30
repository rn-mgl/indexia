import React from "react";
import { TREE_X_SCALE, TREE_Y_SCALE } from "@/configs/visualization.config";
import type { SearchBoardProps } from "@/interfaces/visualization.interface";
import { layoutTree } from "@/utils/tree.util";

const SearchBoard = (props: SearchBoardProps) => {
  const { input, frame, compact, showCosts } = props;
  const { tree, target } = input;

  const nodes = React.useMemo(
    () => layoutTree(tree, tree[0].id).map((node) => ({ ...node, x: node.x * TREE_X_SCALE, y: node.y * TREE_Y_SCALE })),
    [tree],
  );

  const roads = nodes.flatMap((parent) =>
    [
      { childId: parent.left_id, cost: parent.weight_left },
      { childId: parent.right_id, cost: parent.weight_right },
    ].flatMap(({ childId, cost }) => {
      const child = nodes.find(({ id }) => id === childId);
      return child ? [{ parent, child, cost }] : [];
    }),
  );

  const getNodeColor = (id: string, value: number) => {
    if (frame.found && value === target) return { circle: "fill-accent stroke-accent", text: "fill-background" };
    if (id === frame.current_id) return { circle: "fill-secondary stroke-secondary", text: "fill-background" };
    if (frame.visited_ids.includes(id)) return { circle: "fill-primary/60 stroke-primary", text: "fill-background" };

    const stroke = value === target ? "stroke-accent" : "stroke-text/20";
    return frame.frontier_ids.includes(id)
      ? { circle: `fill-secondary/30 ${stroke}`, text: "fill-text" }
      : { circle: `fill-surface ${stroke}`, text: "fill-text" };
  };

  return (
    <svg className="h-full w-full" viewBox="0 0 300 130" role="img" aria-label={`Tree with ${tree.length} values, looking for ${target}`}>
      {roads.map(({ parent, child, cost }) => {
        const isOnPath = frame.path_ids.includes(parent.id) && frame.path_ids.includes(child.id);

        return (
          <g key={child.id}>
            <line
              x1={parent.x}
              y1={parent.y}
              x2={child.x}
              y2={child.y}
              strokeWidth={isOnPath ? 2 : 1}
              className={`transition-all duration-300 ${isOnPath ? (frame.found ? "stroke-accent" : "stroke-secondary") : "stroke-muted"}`}
            />
            {showCosts && !compact && (
              <text
                x={(parent.x + child.x) / 2 + (child.x < parent.x ? -6 : 6)}
                y={(parent.y + child.y) / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={7}
                className="fill-text/60 font-mono"
              >
                {cost}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map(({ id, value, x, y }) => {
        const color = getNodeColor(id, value);

        return (
          <g key={id}>
            <circle cx={x} cy={y} r={9.5} strokeWidth={1.2} className={`transition-colors duration-300 ${color.circle}`} />
            {!compact && (
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={8}
                className={`font-mono transition-colors duration-300 ${color.text}`}
              >
                {value}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export default SearchBoard;
