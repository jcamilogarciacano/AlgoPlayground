export type CellCoord = {
  row: number;
  col: number;
};

export type GridCell = CellCoord & {
  isWall: boolean;
  isStart: boolean;
  isGoal: boolean;
};

export type GridMatrix = GridCell[][];

/**
 * One replayable step of a grid search. `current` is the cell being expanded, `newVisited` the cells it
 * discovered, and `path` is filled in only on the final step when the goal was reached.
 */
export type PathStep = {
  current: CellCoord;
  newVisited: CellCoord[];
  path: CellCoord[];
};
