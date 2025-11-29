import React from 'react';
import './Visualizer.css';

const Visualizer = ({ array, comparisons, swaps, comparisonIndices, swapIndices, isSorted }) => {
  const containerWidth = 80; // Assuming 80% of parent width
  const barWidth = containerWidth / array.length * 0.9; // 90% of available space for each bar

  return (
    <div className="visualizer-container">
      <div className="array-container">
        {array.map((value, idx) => {
          const isComparing = comparisonIndices.includes(idx);
          const isSwapping = swapIndices.includes(idx);

          let barColor = '#4a90e2'; // Default blue
          if (isComparing) {
            barColor = '#f5a623'; // Orange for comparison
          } else if (isSwapping) {
            barColor = '#bd10e0'; // Purple for swap
          }
          if (isSorted) {
            barColor = '#7ed321'; // Green for sorted
          }

          return (
            <div
              className="array-bar"
              key={idx}
              style={{
                height: `${value}px`,
                width: `${barWidth}vw`,
                backgroundColor: barColor,
              }}
            ></div>
          );
        })}
      </div>
      <div className="stats-container">
        <p>Comparisons: {comparisons}</p>
        <p>Swaps: {swaps}</p>
      </div>
    </div>
  );
};

export default Visualizer;
