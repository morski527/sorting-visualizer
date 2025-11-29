import React from 'react';
import './Controls.css';

const Controls = ({
  onGenerateNewArray,
  onSort,
  onStop,
  onAlgorithmChange,
  selectedAlgorithm,
  isSorting,
  onSpeedChange,
  animationSpeed,
  onSizeChange,
  arraySize,
}) => {
  const algorithms = [
    { value: 'bubbleSort', label: 'Bubble Sort' },
    { value: 'mergeSort', label: 'Merge Sort' },
    { value: 'quickSort', label: 'Quick Sort' },
  ];

  return (
    <div className="controls-container">
      <div className="control-group">
        <label htmlFor="algorithm">Algorithm</label>
        <select id="algorithm" onChange={(e) => onAlgorithmChange(e.target.value)} value={selectedAlgorithm} disabled={isSorting}>
          {algorithms.map((alg) => (
            <option key={alg.value} value={alg.value}>
              {alg.label}
            </option>
          ))}
        </select>
      </div>
      <div className="control-group">
        <label htmlFor="size">Size</label>
        <input
          type="number"
          id="size"
          min="10"
          max="200"
          value={arraySize}
          onChange={(e) => onSizeChange(parseInt(e.target.value, 10))}
          disabled={isSorting}
        />
      </div>
      <button onClick={onGenerateNewArray} disabled={isSorting}>Generate New Array</button>
      {!isSorting ? (
        <button onClick={onSort} disabled={isSorting}>Sort</button>
      ) : (
        <button onClick={onStop} className="stop-button">Stop</button>
      )}
      <div className="speed-control">
        <label htmlFor="speed">Speed</label>
        <input
          type="range"
          id="speed"
          min="1"
          max="200"
          value={201 - animationSpeed}
          onChange={(e) => onSpeedChange(201 - parseInt(e.target.value, 10))}
        />
      </div>
    </div>
  );
};

export default Controls;
