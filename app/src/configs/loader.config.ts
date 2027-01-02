import type { LoaderSize, LoaderStyle } from "@/interfaces/loader.interface";

export const LOADER_BARS = ["first", "second", "third"] as const;

export const LOADER_STYLES: Record<LoaderSize, LoaderStyle> = {
  sm: { box: "h-4 gap-0.75", bar: "w-0.75" },
  lg: { box: "h-10 gap-1.5", bar: "w-1.5" },
};
