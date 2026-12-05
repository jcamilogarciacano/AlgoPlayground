import type { SortStep } from './types';

export const generateMergeSortSteps = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];

  const merge = (lo: number, mid: number, hi: number) => {
    const left = arr.slice(lo, mid + 1);
    const right = arr.slice(mid + 1, hi + 1);
    const merged: number[] = [];
    let i = 0;
    let j = 0;

    // What the bars show mid-merge: the merged prefix, then what is left of each half.
    const snapshot = () => [
      ...arr.slice(0, lo),
      ...merged,
      ...left.slice(i),
      ...right.slice(j),
      ...arr.slice(hi + 1),
    ];

    while (i < left.length && j < right.length) {
      const leftIndex = lo + merged.length;
      const rightIndex = leftIndex + (left.length - i);
      steps.push({ type: 'compare', indices: [leftIndex, rightIndex], arraySnapshot: snapshot(), range: [lo, hi] });

      if (left[i] <= right[j]) {
        merged.push(left[i]);
        i += 1;
      } else {
        merged.push(right[j]);
        j += 1;
        steps.push({ type: 'insert', indices: [leftIndex, rightIndex], arraySnapshot: snapshot(), range: [lo, hi] });
      }
    }

    merged.push(...left.slice(i), ...right.slice(j));
    for (let k = 0; k < merged.length; k += 1) {
      arr[lo + k] = merged[k];
    }
  };

  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sort(lo, mid);
    sort(mid + 1, hi);
    merge(lo, mid, hi);
  };

  sort(0, arr.length - 1);

  steps.push({ type: 'done', indices: [-1, -1], arraySnapshot: [...arr] });
  return steps;
};
