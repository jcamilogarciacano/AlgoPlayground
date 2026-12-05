import { useCallback, useEffect, useMemo, useState } from 'react';
import SortingControls, { SortingAlgorithmKey } from '../components/sorting/SortingControls';
import SortingVisualizer, { Highlight } from '../components/sorting/SortingVisualizer';
import { generateBubbleSortSteps } from '../algorithms/sorting/bubbleSort';
import { generateInsertionSortSteps } from '../algorithms/sorting/insertionSort';
import { generateMergeSortSteps } from '../algorithms/sorting/mergeSort';
import { generateQuickSortSteps } from '../algorithms/sorting/quickSort';
import type { SortStep } from '../algorithms/sorting/types';

const generateRandomArray = (size: number) => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
};

const sortingAlgorithms: Record<
  SortingAlgorithmKey,
  { label: string; description: string; generate: (arr: number[]) => SortStep[] }
> = {
  bubble: {
    label: 'Bubble Sort',
    description: 'Compare neighbors and bubble the largest items toward the end of the array.',
    generate: generateBubbleSortSteps,
  },
  insertion: {
    label: 'Insertion Sort',
    description: 'Grow a sorted prefix by inserting each element into its correct position.',
    generate: generateInsertionSortSteps,
  },
  merge: {
    label: 'Merge Sort',
    description:
      'Split the array in halves, sort each half, then merge them by repeatedly taking the smaller front value. O(n log n) every time.',
    generate: generateMergeSortSteps,
  },
  quick: {
    label: 'Quick Sort',
    description:
      'Pick a pivot (purple), move smaller values to its left, then sort both sides the same way. O(n log n) on average.',
    generate: generateQuickSortSteps,
  },
};

const describeStep = (step: SortStep) => {
  const [a, b] = step.indices;
  switch (step.type) {
    case 'done':
      return 'Sorted!';
    case 'swap':
      return `Swapping indices ${a} and ${b}`;
    case 'insert':
      return `Inserting value at index ${a}`;
    case 'pivot':
      return `Partitioning indices ${step.range?.[0]}–${step.range?.[1]} around pivot ${step.arraySnapshot[a]}`;
    default:
      return `Comparing indices ${a} and ${b}`;
  }
};

const SortingPage = () => {
  const [algorithm, setAlgorithm] = useState<SortingAlgorithmKey>('bubble');
  const [arraySize, setArraySize] = useState(20);
  const [speed, setSpeed] = useState(400);
  const [values, setValues] = useState<number[]>(() => generateRandomArray(20));
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setSteps(sortingAlgorithms[algorithm].generate(values));
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [algorithm, values]);

  // Everything on screen comes from the last step that has been replayed.
  const lastStep = currentStepIndex > 0 ? steps[currentStepIndex - 1] : undefined;
  const displayArray = lastStep?.arraySnapshot ?? values;
  const highlighted: Highlight = lastStep && lastStep.indices[0] >= 0 ? lastStep.indices : null;
  const stepInfo = lastStep ? describeStep(lastStep) : 'Ready to sort';

  const handleStep = useCallback(() => {
    setCurrentStepIndex((idx) => {
      if (!steps[idx]) {
        setIsPlaying(false);
        return idx;
      }

      const next = idx + 1;
      if (next >= steps.length) {
        setIsPlaying(false);
      }
      return next;
    });
  }, [steps]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      handleStep();
    }, Math.max(speed, 60));

    return () => window.clearInterval(interval);
  }, [handleStep, isPlaying, speed]);

  const randomizeArray = useCallback(() => {
    setValues(generateRandomArray(arraySize));
  }, [arraySize]);

  const handleSizeChange = (size: number) => {
    setArraySize(size);
    setValues(generateRandomArray(size));
  };

  const togglePlay = () => {
    if (currentStepIndex >= steps.length) {
      setCurrentStepIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleStepClick = () => {
    setIsPlaying(false);
    handleStep();
  };

  const progressText = useMemo(() => {
    if (!steps.length) return 'No steps yet';
    const current = Math.min(currentStepIndex, steps.length);
    return `Step ${current}/${steps.length}`;
  }, [currentStepIndex, steps.length]);

  return (
    <div className="page sorting-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Visualization</p>
          <h2>Sorting Playground</h2>
          <p className="muted">{sortingAlgorithms[algorithm].description}</p>
        </div>
        <div className="chip">{sortingAlgorithms[algorithm].label}</div>
      </div>

      <div className="panel">
        <h3>About this page</h3>
        <p className="muted">
          Sorting algorithms reorder a list by comparing and moving values until everything is in place. Use the
          controls to pick an algorithm, adjust speed, change array size, randomize values, and either autoplay or step
          one comparison at a time. Orange bars are being compared or moved; Merge Sort and Quick Sort fade out
          everything outside the sub-array they are working on.
        </p>
      </div>

      <SortingControls
        isPlaying={isPlaying}
        speed={speed}
        size={arraySize}
        algorithm={algorithm}
        onRandomize={randomizeArray}
        onPlayPause={togglePlay}
        onStep={handleStepClick}
        onSpeedChange={setSpeed}
        onSizeChange={handleSizeChange}
        onAlgorithmChange={(value) => setAlgorithm(value)}
      />

      <SortingVisualizer
        values={displayArray}
        highlighted={highlighted}
        activeRange={lastStep?.range ?? null}
        pivotIndex={lastStep?.pivotIndex ?? null}
        algorithmName={sortingAlgorithms[algorithm].label}
        stepInfo={`${stepInfo} · ${progressText}`}
      />
    </div>
  );
};

export default SortingPage;
