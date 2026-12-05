import { describe, expect, it } from 'vitest';
import { generateBubbleSortSteps } from './bubbleSort';
import { generateInsertionSortSteps } from './insertionSort';
import { generateMergeSortSteps } from './mergeSort';
import { generateQuickSortSteps } from './quickSort';
import type { SortStep } from './types';

const generators: Record<string, (input: number[]) => SortStep[]> = {
  'Bubble Sort': generateBubbleSortSteps,
  'Insertion Sort': generateInsertionSortSteps,
  'Merge Sort': generateMergeSortSteps,
  'Quick Sort': generateQuickSortSteps,
};

// Small deterministic PRNG so failures are reproducible.
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 2 ** 32;
  return seed / 2 ** 32;
};

const randomArray = (length: number, seed: number) => {
  const next = seeded(seed);
  return Array.from({ length }, () => Math.floor(next() * 90) + 10);
};

const cases: [string, number[]][] = [
  ['an empty array', []],
  ['a single value', [42]],
  ['two values', [9, 3]],
  ['an already sorted array', [1, 2, 3, 4, 5, 6]],
  ['a reversed array', [9, 8, 7, 6, 5, 4, 3, 2, 1]],
  ['duplicates', [5, 1, 5, 3, 1, 5, 3]],
  ['all equal values', [7, 7, 7, 7]],
  ...[1, 2, 3, 4, 5].map((seed): [string, number[]] => [`random array #${seed}`, randomArray(5 + seed * 9, seed)]),
];

const ascending = (values: number[]) => [...values].sort((a, b) => a - b);

describe.each(Object.entries(generators))('%s', (_name, generate) => {
  it.each(cases)('ends sorted for %s', (_label, input) => {
    const steps = generate(input);
    const last = steps[steps.length - 1];
    expect(last.type).toBe('done');
    expect(last.arraySnapshot).toEqual(ascending(input));
  });

  it.each(cases)('only ever shows a reordering of the input for %s', (_label, input) => {
    for (const step of generate(input)) {
      expect(ascending(step.arraySnapshot)).toEqual(ascending(input));
    }
  });

  it('keeps step indices inside the array', () => {
    const input = randomArray(30, 99);
    for (const step of generate(input)) {
      if (step.type === 'done') continue;
      for (const index of step.indices) {
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(input.length);
      }
    }
  });

  it('does not modify its input', () => {
    const input = [3, 1, 2];
    generate(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
