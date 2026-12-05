import type { CellCoord, GridCell, GridMatrix } from './types';

export const key = (cell: CellCoord) => `${cell.row}-${cell.col}`;

export const toCoord = (cell: CellCoord): CellCoord => ({ row: cell.row, col: cell.col });

export const findEndpoints = (grid: GridMatrix) => {
  let start: GridCell | undefined;
  let goal: GridCell | undefined;
  for (const row of grid) {
    for (const cell of row) {
      if (cell.isStart) start = cell;
      if (cell.isGoal) goal = cell;
    }
  }
  return { start, goal };
};

/** Up, down, left and right neighbours that are inside the grid. Walls are left for the caller to skip. */
export const getNeighbors = (grid: GridMatrix, cell: CellCoord) => {
  const deltas = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const neighbors: GridCell[] = [];
  for (const [dr, dc] of deltas) {
    const nr = cell.row + dr;
    const nc = cell.col + dc;
    if (nr < 0 || nr >= grid.length || nc < 0 || nc >= grid[0].length) continue;
    neighbors.push(grid[nr][nc]);
  }
  return neighbors;
};

export const rebuildPath = (parents: Map<string, string>, goalKey: string, startKey: string): CellCoord[] => {
  const path: CellCoord[] = [];
  let currentKey: string | undefined = goalKey;
  while (currentKey) {
    const [row, col] = currentKey.split('-').map(Number);
    path.push({ row, col });
    if (currentKey === startKey) break;
    currentKey = parents.get(currentKey);
  }
  return path.reverse();
};
