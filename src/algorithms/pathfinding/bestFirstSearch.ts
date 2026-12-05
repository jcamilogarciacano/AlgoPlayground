import { MinHeap } from './minHeap';
import { findEndpoints, getNeighbors, key, rebuildPath, toCoord } from './gridUtils';
import type { CellCoord, GridCell, GridMatrix, PathStep } from './types';

export type Heuristic = (cell: CellCoord, goal: CellCoord) => number;

type OpenEntry = { cell: GridCell; cost: number; estimate: number; order: number };

/**
 * Shared core of Dijkstra and A*: always expand the open cell with the lowest cost so far plus the heuristic's
 * estimate of the remaining cost. Every move costs 1. With a heuristic of 0 this is Dijkstra; with an admissible
 * one (it never overestimates) it is A*, and both return a shortest path.
 */
export const bestFirstSearch = (grid: GridMatrix, heuristic: Heuristic): PathStep[] => {
  const steps: PathStep[] = [];
  const { start, goal } = findEndpoints(grid);
  if (!start || !goal) return steps;

  const startKey = key(start);
  const goalKey = key(goal);
  const costs = new Map<string, number>([[startKey, 0]]);
  const parents = new Map<string, string>();
  const settled = new Set<string>();

  // Ties go to the cell that looks closer to the goal, then to the one found first.
  let order = 0;
  const open = new MinHeap<OpenEntry>(
    (a, b) => a.cost + a.estimate - (b.cost + b.estimate) || a.estimate - b.estimate || a.order - b.order,
  );
  open.push({ cell: start, cost: 0, estimate: heuristic(start, goal), order: order++ });

  steps.push({ current: toCoord(start), newVisited: [toCoord(start)], path: [] });

  while (open.size) {
    const { cell: current, cost } = open.pop() as OpenEntry;
    const currentKey = key(current);
    // A cell can be queued more than once; only its cheapest entry is expanded.
    if (settled.has(currentKey)) continue;
    settled.add(currentKey);

    if (currentKey === goalKey) {
      steps.push({ current: toCoord(current), newVisited: [], path: rebuildPath(parents, goalKey, startKey) });
      break;
    }

    const newlyVisited: CellCoord[] = [];
    for (const neighbor of getNeighbors(grid, current)) {
      const neighborKey = key(neighbor);
      if (neighbor.isWall || settled.has(neighborKey)) continue;
      const nextCost = cost + 1;
      if (nextCost >= (costs.get(neighborKey) ?? Infinity)) continue;
      costs.set(neighborKey, nextCost);
      parents.set(neighborKey, currentKey);
      open.push({ cell: neighbor, cost: nextCost, estimate: heuristic(neighbor, goal), order: order++ });
      newlyVisited.push(toCoord(neighbor));
    }

    steps.push({ current: toCoord(current), newVisited: newlyVisited, path: [] });
  }

  return steps;
};
