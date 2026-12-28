"use client";

import React from "react";
import SortingAnimation from "@/components/sorting/SortingAnimation";
import type { SortingAlgorithmId } from "@/interfaces/sorting.interface";
import { sortingAlgorithms } from "@/utils/sorting.algorithms";
import { shuffleValues, START_VALUES } from "@/utils/sorting.util";

const STEP_MS = 100;
const PAUSE_STEPS = 12;

// Sorts, rests on the sorted array for a moment, then starts over shuffled.
const SortingPreview = (props: { algorithm: SortingAlgorithmId }) => {
  const { algorithm } = props;
  const [values, setValues] = React.useState<readonly number[]>(START_VALUES);

  const frames = React.useMemo(() => {
    const sorting = sortingAlgorithms[algorithm](values);
    const rest = Array.from({ length: PAUSE_STEPS }, () => sorting[sorting.length - 1]);

    return [...sorting, ...rest];
  }, [algorithm, values]);

  return (
    <SortingAnimation
      frames={frames}
      durationMs={frames.length * STEP_MS}
      onFinish={() => setValues(shuffleValues)}
    />
  );
};

export default SortingPreview;
