import { BARS_HEIGHT, BARS_LABEL_SPACE, BARS_WIDTH } from "@/configs/visualization.config";
import type { BoardProps } from "@/interfaces/visualization.interface";

const SortingBoard = (props: BoardProps<"sorting">) => {
  const { frame, compact } = props;
  const { values, activeIndices, pivotIndex, settledIndices } = frame;

  const slot = BARS_WIDTH / values.length;
  const barWidth = Math.min(slot * 0.8, 40);
  const maxValue = Math.max(1, ...values);
  const occurrences = new Map<number, number>();

  const bars = values.map((value, index) => {
    const occurrence = occurrences.get(value) ?? 0;
    occurrences.set(value, occurrence + 1);

    const color = (() => {
      if (activeIndices.includes(index)) return "fill-secondary";
      if (index === pivotIndex) return "fill-accent";
      return settledIndices.includes(index) ? "fill-primary" : "fill-muted";
    })();

    return { key: `${value}-${occurrence}`, value, index, color, height: 6 + (value / maxValue) * (BARS_HEIGHT - BARS_LABEL_SPACE - 6) };
  });

  // Drawn in a fixed order: moving an element in the page would cut off its slide.
  bars.sort((a, b) => a.key.localeCompare(b.key));

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${BARS_WIDTH} ${BARS_HEIGHT}`} role="img" aria-label={`Values: ${values.join(", ")}`}>
      {bars.map((bar) => (
        <g
          key={bar.key}
          className="transition-transform duration-300 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(${(bar.index + 0.5) * slot}px)` }}
        >
          <rect
            x={-barWidth / 2}
            y={BARS_HEIGHT - bar.height}
            width={barWidth}
            height={bar.height}
            rx={2}
            className={`transition-colors duration-300 ${bar.color}`}
          />
          {!compact && (
            <text y={BARS_HEIGHT - bar.height - 4} textAnchor="middle" fontSize={values.length > 14 ? 6.5 : 9} className="fill-text font-mono">
              {bar.value}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

export default SortingBoard;
