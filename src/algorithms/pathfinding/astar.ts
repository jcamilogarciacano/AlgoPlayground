import { bestFirstSearch, type Heuristic } from './bestFirstSearch';
import type { GridMatrix, PathStep } from './types';

/** Grid distance ignoring walls. It never overestimates on a 4-way grid, so A* still finds a shortest path. */
const manhattan: Heuristic = (cell, goal) => Math.abs(cell.row - goal.row) + Math.abs(cell.col - goal.col);

/** A*: Dijkstra steered toward the goal by the Manhattan-distance estimate. */
export const aStar = (grid: GridMatrix): PathStep[] => bestFirstSearch(grid, manhattan);
