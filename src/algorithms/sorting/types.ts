export type SortStepType = 'compare' | 'swap' | 'insert' | 'pivot' | 'done';

export type SortStep = {
  type: SortStepType;
  indices: [number, number];
  arraySnapshot: number[];
  /** Inclusive [start, end] of the sub-array being merged or partitioned, if any. */
  range?: [number, number];
  /** Index of the current quick sort pivot, if any. */
  pivotIndex?: number;
};
