// From the 2 tile upwards. Tiles past the end keep the last color.
const TILE_COLORS = [
  { tile: "fill-muted/60", text: "fill-text" },
  { tile: "fill-muted", text: "fill-text" },
  { tile: "fill-secondary/40", text: "fill-text" },
  { tile: "fill-secondary/70", text: "fill-background" },
  { tile: "fill-secondary", text: "fill-background" },
  { tile: "fill-primary/70", text: "fill-background" },
  { tile: "fill-primary", text: "fill-background" },
  { tile: "fill-accent", text: "fill-background" },
  { tile: "fill-danger", text: "fill-background" },
];

export const getTileColor = (value: number) =>
  TILE_COLORS[Math.min(Math.log2(value), TILE_COLORS.length) - 1];

export const getFontSize = (value: number) => (value < 100 ? 0.42 : value < 1000 ? 0.36 : 0.28);
