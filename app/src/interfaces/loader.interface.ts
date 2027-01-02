export type LoaderSize = "sm" | "lg";

export interface LoaderStyle {
  box: string;
  bar: string;
}

export interface WaveLoaderProps {
  size: LoaderSize;
}
