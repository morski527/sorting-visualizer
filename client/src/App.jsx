import React, { useState, useEffect, useRef } from 'react';
import Visualizer from './components/Visualizer';
import Controls from './components/Controls';
import * as sortingAlgorithms from './sortingAlgorithms';

function App() {
  const [array, setArray] = useState([]);
  const [preSortArray, setPreSortArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubbleSort');
  const [isSorting, setIsSorting] = useState(false);
  const [isSorted, setIsSorted] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [comparisonIndices, setComparisonIndices] = useState([]);
  const [swapIndices, setSwapIndices] = useState([]);
  const [animationSpeed, setAnimationSpeed] = useState(50);

  const animationTimeoutId = useRef(null);
  const speedRef = useRef(animationSpeed);
  speedRef.current = animationSpeed;

  useEffect(() => {
    generateNewArray();
  }, [arraySize]); // Regenerate array when size changes

  useEffect(() => {
    return () => {
      clearTimeout(animationTimeoutId.current); // Cleanup on unmount
    };
  }, []);

  const generateNewArray = () => {
    clearTimeout(animationTimeoutId.current);
    setIsSorted(false);
    const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 230) + 20);
    setArray(newArray);
    setPreSortArray([...newArray]);
    setIsSorting(false);
    setComparisons(0);
    setSwaps(0);
    setComparisonIndices([]);
    setSwapIndices([]);
  };

  const handleAlgorithmChange = (algorithm) => {
    setSelectedAlgorithm(algorithm);
  };

  const handleSpeedChange = (speed) => {
    setAnimationSpeed(speed);
  };

  const handleSizeChange = (size) => {
    const newSize = Math.max(10, Math.min(200, size)); // Clamp size between 10 and 200
    if (newSize !== arraySize) {
      setArraySize(newSize);
    }
  };

  const handleStop = () => {
    clearTimeout(animationTimeoutId.current);
    setIsSorting(false);
    setIsSorted(false);
    setArray([...preSortArray]);
    setComparisonIndices([]);
    setSwapIndices([]);
  };

  const handleSort = () => {
    setIsSorting(true);
    setIsSorted(false);
    setComparisons(0);
    setSwaps(0);

    const animations = sortingAlgorithms[selectedAlgorithm]([...array]);
    
    const animate = (i) => {
      if (i >= animations.length) {
        setIsSorting(false);
        setIsSorted(true);
        setComparisonIndices([]);
        setSwapIndices([]);
        return;
      }

      const [type, ...args] = animations[i];

      setArray(prevArray => {
        const newArray = [...prevArray];
        if (type === 'compare') {
          setComparisons(prev => prev + 1);
          setComparisonIndices([args[0], args[1]]);
          setSwapIndices([]);
        } else if (type === 'swap') {
          setSwaps(prev => prev + 1);
          const [idx1, val1, idx2, val2] = args;
          newArray[idx1] = val1;
          newArray[idx2] = val2;
          setSwapIndices([idx1, idx2]);
          setComparisonIndices([]);
        } else if (type === 'overwrite') {
          const [idx, val] = args;
          newArray[idx] = val;
        }
        return newArray;
      });

      animationTimeoutId.current = setTimeout(() => animate(i + 1), speedRef.current);
    };

    animate(0);
  };

  return (
    <div className="app-container">
      <div className="App">
        <h1>Sorting Visualizer</h1>
        <Controls
          onGenerateNewArray={generateNewArray}
          onSort={handleSort}
          onStop={handleStop}
          onAlgorithmChange={handleAlgorithmChange}
          selectedAlgorithm={selectedAlgorithm}
          isSorting={isSorting}
          onSpeedChange={handleSpeedChange}
          animationSpeed={animationSpeed}
          onSizeChange={handleSizeChange}
          arraySize={arraySize}
        />
        <Visualizer
          array={array}
          comparisons={comparisons}
          swaps={swaps}
          comparisonIndices={comparisonIndices}
          swapIndices={swapIndices}
          isSorted={isSorted}
        />
      </div>
    </div>
  );
}

export default App;
