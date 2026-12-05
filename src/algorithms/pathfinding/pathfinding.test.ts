import { describe, expect, it } from 'vitest';
import { bfs } from './bfs';
import { dijkstra } from './dijkstra';
import { aStar } from './astar';
import type { CellCoord, GridMatrix, PathStep } from './types';

const algorithms: Record<string, (grid: GridMatrix) => PathStep[]> = { BFS: bfs, Dijkstra: dijkstra, 'A*': aStar };

/** `S` start, `G` goal, `#` wall, anything else is open. */
const parseGrid = (rows: string[]): GridMatrix =>
  rows.map((line, row) =>
    [...line].map((char, col) => ({ row, col, isWall: char === '#', isStart: char === 'S', isGoal: char === 'G' })),
  );

const finalPath = (steps: PathStep[]) => steps[steps.length - 1]?.path ?? [];

const findCell = (grid: GridMatrix, match: (cell: GridMatrix[number][number]) => boolean): CellCoord => {
  const cell = grid.flat().find(match);
  if (!cell) throw new Error('cell not found');
  return { row: cell.row, col: cell.col };
};

const expectValidPath = (grid: GridMatrix, path: CellCoord[]) => {
  expect(path[0]).toEqual(findCell(grid, (cell) => cell.isStart));
  expect(path[path.length - 1]).toEqual(findCell(grid, (cell) => cell.isGoal));
  path.forEach((cell, i) => {
    expect(grid[cell.row][cell.col].isWall).toBe(false);
    if (i > 0) {
      const prev = path[i - 1];
      expect(Math.abs(cell.row - prev.row) + Math.abs(cell.col - prev.col)).toBe(1);
    }
  });
};

const grids: { name: string; rows: string[]; moves: number | null }[] = [
  { name: 'start next to goal', rows: ['SG'], moves: 1 },
  { name: 'an open grid', rows: ['.......', '.S...G.', '.......'], moves: 4 },
  {
    // Walls force the path down column 0, up column 2 and around the right edge.
    name: 'a maze that forces a detour',
    rows: ['S#....', '.#.##.', '.#.#G.', '...#..'],
    moves: 14,
  },
  { name: 'a goal walled off from the start', rows: ['S..#...', '...#.G.', '...#...'], moves: null },
];

describe.each(Object.entries(algorithms))('%s', (_name, search) => {
  it.each(grids)('finds the shortest path on $name', ({ rows, moves }) => {
    const grid = parseGrid(rows);
    const path = finalPath(search(grid));
    if (moves === null) {
      expect(path).toEqual([]);
      return;
    }
    expectValidPath(grid, path);
    expect(path.length - 1).toBe(moves);
  });

  it('returns no steps when the grid has no start or goal', () => {
    expect(search(parseGrid(['....']))).toEqual([]);
  });
});

// Random 20 x 40 grids like the app's, with a seeded PRNG so failures are reproducible.
const randomGrid = (seed: number, wallChance: number): GridMatrix => {
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 2 ** 32;
    return seed / 2 ** 32;
  };
  const rows = 20;
  const cols = 40;
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      const isStart = row === 10 && col === 2;
      const isGoal = row === 10 && col === cols - 3;
      return { row, col, isStart, isGoal, isWall: !isStart && !isGoal && next() < wallChance };
    }),
  );
};

describe('BFS, Dijkstra and A* agree', () => {
  const seeds = [1, 2, 3, 4, 5, 6, 7, 8];

  it.each(seeds)('on the path length for random grid #%i', (seed) => {
    const grid = randomGrid(seed, 0.3);
    const [bfsPath, dijkstraPath, aStarPath] = [bfs, dijkstra, aStar].map((search) => finalPath(search(grid)));

    expect(dijkstraPath.length).toBe(bfsPath.length);
    expect(aStarPath.length).toBe(bfsPath.length);
    if (bfsPath.length) {
      [bfsPath, dijkstraPath, aStarPath].forEach((path) => expectValidPath(grid, path));
    }
  });

  it('with A* expanding no more cells than Dijkstra', () => {
    for (const seed of seeds) {
      const grid = randomGrid(seed, 0.2);
      expect(aStar(grid).length).toBeLessThanOrEqual(dijkstra(grid).length);
    }
  });

  it('on a grid where A* has a clear advantage', () => {
    const grid = randomGrid(42, 0);
    expect(finalPath(aStar(grid)).length - 1).toBe(35);
    expect(aStar(grid).length).toBeLessThan(dijkstra(grid).length / 5);
  });
});
