import React from 'react';

export type Highlight = [number, number] | null;

type SortingVisualizerProps = {
  values: number[];
  highlighted: Highlight;
  activeRange?: [number, number] | null;
  pivotIndex?: number | null;
  algorithmName: string;
  stepInfo?: string;
};

const SortingVisualizer: React.FC<SortingVisualizerProps> = ({
  values,
  highlighted,
  activeRange,
  pivotIndex,
  algorithmName,
  stepInfo,
}) => {
  const maxValue = Math.max(...values, 1);

  return (
    <div className="panel visualizer">
      <div className="visualizer-header">
        <div className="visualizer-title">{algorithmName}</div>
        <div className="muted">{stepInfo ?? 'Ready to sort'}</div>
      </div>
      <div className="bars" aria-label="sorting bars">
        {values.map((value, index) => {
          const height = (value / maxValue) * 100;
          const classes = ['bar'];
          if (highlighted?.includes(index)) classes.push('bar-active');
          if (index === pivotIndex) classes.push('bar-pivot');
          if (activeRange && (index < activeRange[0] || index > activeRange[1])) classes.push('bar-dim');
          return (
            <div
              key={index}
              className={classes.join(' ')}
              style={{ height: `${height}%` }}
              title={`Index ${index}: ${value}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SortingVisualizer;
