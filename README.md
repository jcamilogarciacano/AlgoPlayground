# AlgoPlayground

Step through classic algorithms and watch them work. Built with React and TypeScript.

**[Open the live demo →](https://jcamilogarciacano.github.io/AlgoPlayground/)**

## What's inside

- **Sorting:** Bubble, Insertion, Merge and Quick Sort, with play, pause, single-step and speed control. Merge and Quick Sort fade out everything but the sub-array they are working on, and Quick Sort marks its pivot.
- **Pathfinding:** Breadth-first search, Dijkstra and A* on a grid. Draw walls, pick an algorithm, then watch the frontier expand and the shortest path appear. Running all three on the same walls shows how much less A* explores.
- **Trees:** Binary search tree insert, delete and search, with the search path highlighted step by step.

The sorting and pathfinding algorithms record a list of steps first, and the UI only replays them; the tree operations are pure functions. That keeps the algorithm code in `src/algorithms/` free of React, and easy to test: Vitest checks that every sort ends sorted and that BFS, Dijkstra and A* find shortest paths of the same length, or none when the goal is walled off.

## Tech

React 18 · TypeScript · Vite · React Router · plain CSS · Vitest

## Run it locally

```bash
git clone https://github.com/jcamilogarciacano/AlgoPlayground.git
cd AlgoPlayground
npm install
npm run dev
```

`npm test` runs the unit tests. `npm run build` makes a production build in `dist/`. Every push to `main` deploys to GitHub Pages (`.github/workflows/pages.yml`).

## Project structure

```
src/
├── algorithms/   sorting, pathfinding and tree logic
├── components/   visualizers, controls and layout
├── pages/        Home, Sorting, Pathfinding, Trees
└── styles/       global CSS
```

## Next

- Weighted cells, where Dijkstra and A* find cheaper paths than BFS.
- Step backwards through a run.
- Mobile layout and accessibility pass.
