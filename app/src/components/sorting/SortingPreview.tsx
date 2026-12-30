"use client";

import React from "react";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import { PREVIEW_PAUSE_STEPS, PREVIEW_STEP_MS } from "@/configs/playback.config";
import type { SortingPreviewProps } from "@/interfaces/sorting.interface";
import { sortingAlgorithms } from "@/utils/sorting.algorithms";
import { SORTING_START_VALUES } from "@/configs/sorting.config";
import { shuffleValues } from "@/utils/sorting.util";

// Sorts, rests on the sorted array for a moment, then starts over shuffled.
const SortingPreview = (props: SortingPreviewProps) => {
  const { algorithm } = props;
  const [values, setValues] = React.useState<readonly number[]>(SORTING_START_VALUES);

  const frames = React.useMemo(() => {
    const sorting = sortingAlgorithms[algorithm](values);
    const rest = Array.from({ length: PREVIEW_PAUSE_STEPS }, () => sorting[sorting.length - 1]);

    return [...sorting, ...rest];
  }, [algorithm, values]);

  return (
    <SortingAnimation
      frames={frames}
      durationMs={frames.length * PREVIEW_STEP_MS}
      onFinish={() => setValues(shuffleValues)}
    />
  );
};

export default SortingPreview;
