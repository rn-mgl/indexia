import { TILE_COLORS } from "@/configs/tiles.config";

export const getTileColor = (value: number) =>
  TILE_COLORS[Math.min(Math.log2(value), TILE_COLORS.length) - 1];

export const getFontSize = (value: number) => (value < 100 ? 0.42 : value < 1000 ? 0.36 : 0.28);
