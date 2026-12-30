import type { ReactNode } from "react";

interface CellGridProps {
  cols: number;
  rows: number;
  onSelect: (index: number) => void;
  getCell: (index: number) => { label: string; className: string; content?: ReactNode; isDisabled?: boolean };
}

// A board that is edited by clicking its cells.
const CellGrid = (props: CellGridProps) => (
  <div className="grid w-full gap-px" style={{ gridTemplateColumns: `repeat(${props.cols}, minmax(0, 1fr))` }}>
    {Array.from({ length: props.cols * props.rows }, (_, index) => {
      const cell = props.getCell(index);

      return (
        <button
          type="button"
          key={index}
          disabled={cell.isDisabled}
          onClick={() => props.onSelect(index)}
          aria-label={`Column ${(index % props.cols) + 1}, row ${Math.floor(index / props.cols) + 1}: ${cell.label}`}
          className={`flex aspect-square items-center justify-center rounded-xs font-mono text-xs transition-colors duration-150 enabled:hover:ring-1 enabled:hover:ring-text/50 disabled:cursor-default ${cell.className}`}
        >
          {cell.content}
        </button>
      );
    })}
  </div>
);

export default CellGrid;
