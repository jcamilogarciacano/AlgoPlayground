import { bestFirstSearch } from './bestFirstSearch';
import type { GridMatrix, PathStep } from './types';

/** Dijkstra's algorithm: expand cells in order of distance from the start, with no guess about the goal. */
export const dijkstra = (grid: GridMatrix): PathStep[] => bestFirstSearch(grid, () => 0);
