import { COMB_SHRINK_FACTOR } from "@/configs/sorting.config";
import type { SortingAlgorithm, SortingAlgorithmId } from "@/interfaces/sorting.interface";
import { createFrameRecorder } from "@/utils/sorting.util";

export const quickSort: SortingAlgorithm = (values) => {
  const recorder = createFrameRecorder(values);

  const sort = (lowIndex: number, highIndex: number) => {
    if (lowIndex > highIndex) return;

    if (lowIndex === highIndex) {
      recorder.markSettled(lowIndex);
      recorder.capture();
      return;
    }

    const pivotIndex = highIndex;
    const pivotValue = recorder.getValues()[pivotIndex];

    let storeIndex = lowIndex;

    for (
      let currentIndex = lowIndex;
      currentIndex < highIndex;
      currentIndex++
    ) {
      recorder.capture({ activeIndices: [currentIndex], pivotIndex });

      if (recorder.getValues()[currentIndex] < pivotValue) {
        recorder.swap(storeIndex, currentIndex);

        storeIndex++;

        recorder.capture({
          activeIndices: [storeIndex - 1, currentIndex],
          pivotIndex,
        });
      }
    }

    recorder.swap(storeIndex, pivotIndex);
    recorder.markSettled(storeIndex);

    recorder.capture();

    sort(lowIndex, storeIndex - 1);
    sort(storeIndex + 1, highIndex);
  };

  recorder.capture();

  sort(0, recorder.getValues().length - 1);

  return recorder.getFrames();
};

export const insertionSort: SortingAlgorithm = (values) => {
  const recorder = createFrameRecorder(values);
  const valueCount = recorder.getValues().length;

  recorder.capture();

  for (let currentIndex = 1; currentIndex < valueCount; currentIndex++) {
    let compareIndex = currentIndex;

    while (
      compareIndex > 0 &&
      recorder.getValues()[compareIndex - 1] >
        recorder.getValues()[compareIndex]
    ) {
      recorder.capture({ activeIndices: [compareIndex - 1, compareIndex] });

      recorder.swap(compareIndex - 1, compareIndex);

      compareIndex--;
    }

    recorder.capture({ activeIndices: [compareIndex] });
  }

  for (let settledIndex = 0; settledIndex < valueCount; settledIndex++) {
    recorder.markSettled(settledIndex);
  }

  recorder.capture();

  return recorder.getFrames();
};

// Selection sort from both ends: each pass places the minimum and the maximum.
export const doubleSelectionSort: SortingAlgorithm = (values) => {
  const recorder = createFrameRecorder(values);
  const valueCount = recorder.getValues().length;

  recorder.capture();

  for (
    let lowIndex = 0, highIndex = valueCount - 1;
    lowIndex <= highIndex;
    lowIndex++, highIndex--
  ) {
    let minimumIndex = lowIndex;
    let maximumIndex = lowIndex;

    for (let scanIndex = lowIndex + 1; scanIndex <= highIndex; scanIndex++) {
      recorder.capture({
        activeIndices: [minimumIndex, maximumIndex, scanIndex],
      });

      const current = recorder.getValues();

      if (current[scanIndex] < current[minimumIndex]) minimumIndex = scanIndex;
      if (current[scanIndex] >= current[maximumIndex]) maximumIndex = scanIndex;
    }

    recorder.swap(lowIndex, minimumIndex);

    // The first swap moved the maximum if it was sitting at the low end.
    if (maximumIndex === lowIndex) maximumIndex = minimumIndex;

    recorder.swap(highIndex, maximumIndex);

    recorder.capture({ activeIndices: [lowIndex, highIndex] });
  }

  for (let settledIndex = 0; settledIndex < valueCount; settledIndex++) {
    recorder.markSettled(settledIndex);
  }

  recorder.capture();

  return recorder.getFrames();
};

// Bubble sort over a shrinking gap, so small values reach the front quickly.
export const combSort: SortingAlgorithm = (values) => {
  const recorder = createFrameRecorder(values);
  const valueCount = recorder.getValues().length;

  let gap = valueCount;
  let swapped = true;

  recorder.capture();

  while (gap > 1 || swapped) {
    gap = Math.max(1, Math.floor(gap / COMB_SHRINK_FACTOR));
    swapped = false;

    for (let leftIndex = 0; leftIndex + gap < valueCount; leftIndex++) {
      const rightIndex = leftIndex + gap;

      if (recorder.getValues()[leftIndex] > recorder.getValues()[rightIndex]) {
        recorder.swap(leftIndex, rightIndex);
        swapped = true;
      }

      recorder.capture({ activeIndices: [leftIndex, rightIndex] });
    }
  }

  for (let settledIndex = 0; settledIndex < valueCount; settledIndex++) {
    recorder.markSettled(settledIndex);
  }

  recorder.capture();

  return recorder.getFrames();
};

export const sortingAlgorithms = {
  quick_sort: quickSort,
  insertion_sort: insertionSort,
  double_selection_sort: doubleSelectionSort,
  comb_sort: combSort,
} satisfies Record<SortingAlgorithmId, SortingAlgorithm>;
