# AlgoPlayground

Step through classic algorithms and watch them work. Built with React and TypeScript.

**[Open the live demo →](https://jcamilogarciacano.github.io/AlgoPlayground/)**

## What's inside

- **Sorting:** Bubble Sort and Insertion Sort, with play, pause, single-step and speed control.
- **Pathfinding:** Breadth-first search on a grid. Draw walls, then watch the frontier expand and the shortest path appear.
- **Trees:** Binary search tree insert, delete and search, with the search path highlighted step by step.

The sorting and pathfinding algorithms record a list of steps first, and the UI only replays them; the tree operations are pure functions. That keeps the algorithm code in `src/algorithms/` free of React.

## Tech

React 18 · TypeScript · Vite · React Router · plain CSS

## Run it locally

```bash
git clone https://github.com/jcamilogarciacano/AlgoPlayground.git
cd AlgoPlayground
npm install
npm run dev
```

`npm run build` makes a production build in `dist/`. Every push to `main` deploys to GitHub Pages (`.github/workflows/pages.yml`).

## Project structure

```
src/
├── algorithms/   sorting, pathfinding and tree logic
├── components/   visualizers, controls and layout
├── pages/        Home, Sorting, Pathfinding, Trees
└── styles/       global CSS
```

## Next

- Wire the Merge Sort, Quick Sort, Dijkstra and A* implementations (already in `src/algorithms/`) into the UI.
- Unit tests for the step generators.
- Mobile layout and accessibility pass.
