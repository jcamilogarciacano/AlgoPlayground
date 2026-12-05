import { findEndpoints, getNeighbors, key, rebuildPath, toCoord } from './gridUtils';
import type { CellCoord, GridCell, GridMatrix, PathStep } from './types';

export const bfs = (grid: GridMatrix): PathStep[] => {
  const steps: PathStep[] = [];
  const { start, goal } = findEndpoints(grid);
  if (!start || !goal) return steps;

  const startKey = key(start);
  const goalKey = key(goal);
  const visited = new Set<string>([startKey]);
  const parents = new Map<string, string>();
  const queue: GridCell[] = [start];

  steps.push({ current: toCoord(start), newVisited: [toCoord(start)], path: [] });

  while (queue.length) {
    const current = queue.shift() as GridCell;
    const currentKey = key(current);

    if (currentKey === goalKey) {
      const path = rebuildPath(parents, goalKey, startKey);
      steps.push({ current: toCoord(current), newVisited: [], path });
      break;
    }

    const neighbors = getNeighbors(grid, current);
    const newlyVisited: CellCoord[] = [];

    for (const neighbor of neighbors) {
      const neighborKey = key(neighbor);
      if (visited.has(neighborKey) || neighbor.isWall) continue;
      visited.add(neighborKey);
      parents.set(neighborKey, currentKey);
      queue.push(neighbor);
      newlyVisited.push(toCoord(neighbor));
    }

    steps.push({
      current: toCoord(current),
      newVisited: newlyVisited,
      path: [],
    });
  }

  return steps;
};
