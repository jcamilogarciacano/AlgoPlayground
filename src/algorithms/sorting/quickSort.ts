import type { SortStep } from './types';

export const generateQuickSortSteps = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];

  // Lomuto partition: the last element is the pivot; smaller values are swapped to the front.
  const partition = (lo: number, hi: number) => {
    const pivot = arr[hi];
    const range: [number, number] = [lo, hi];
    steps.push({ type: 'pivot', indices: [hi, hi], arraySnapshot: [...arr], range, pivotIndex: hi });

    let boundary = lo;
    for (let j = lo; j < hi; j += 1) {
      steps.push({ type: 'compare', indices: [j, hi], arraySnapshot: [...arr], range, pivotIndex: hi });
      if (arr[j] < pivot) {
        if (boundary !== j) {
          [arr[boundary], arr[j]] = [arr[j], arr[boundary]];
          steps.push({ type: 'swap', indices: [boundary, j], arraySnapshot: [...arr], range, pivotIndex: hi });
        }
        boundary += 1;
      }
    }

    if (boundary !== hi) {
      [arr[boundary], arr[hi]] = [arr[hi], arr[boundary]];
      steps.push({ type: 'swap', indices: [boundary, hi], arraySnapshot: [...arr], range, pivotIndex: boundary });
    }
    return boundary;
  };

  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    const pivotIndex = partition(lo, hi);
    sort(lo, pivotIndex - 1);
    sort(pivotIndex + 1, hi);
  };

  sort(0, arr.length - 1);

  steps.push({ type: 'done', indices: [-1, -1], arraySnapshot: [...arr] });
  return steps;
};
