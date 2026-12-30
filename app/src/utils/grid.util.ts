// One path per layer keeps the DOM small while frames change quickly.
export const toCellPath = (indices: readonly number[], cols: number) =>
  indices.map((index) => `M${index % cols} ${Math.floor(index / cols)}h1v1h-1z`).join("");

export const toCellCenter = (index: number, cols: number) => ({
  x: (index % cols) + 0.5,
  y: Math.floor(index / cols) + 0.5,
});
