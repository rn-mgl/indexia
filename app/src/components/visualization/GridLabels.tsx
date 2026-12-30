interface GridLabelsProps {
  cols: number;
  rows: number;
  space: number;
  nameColumn: (col: number) => string;
}

// Column and row names along the edge of a board, so a step can point at a cell.
const GridLabels = (props: GridLabelsProps) => (
  <g fontSize={0.36} textAnchor="middle" dominantBaseline="central" className="fill-text/50 font-mono">
    {Array.from({ length: props.cols }, (_, col) => (
      <text key={col} x={col + 0.5} y={-props.space / 2}>
        {props.nameColumn(col)}
      </text>
    ))}
    {Array.from({ length: props.rows }, (_, row) => (
      <text key={row} x={-props.space / 2} y={row + 0.5}>
        {row + 1}
      </text>
    ))}
  </g>
);

export default GridLabels;
