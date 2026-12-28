export interface PlaybackOptions<Frame> {
  frames: readonly Frame[];
  // Without a duration the first frame is shown as a still image.
  durationMs?: number;
  onFinish?: () => void;
}
