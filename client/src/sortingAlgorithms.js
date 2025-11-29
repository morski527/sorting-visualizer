// client/src/sortingAlgorithms.js

export function bubbleSort(array) {
  const animations = [];
  const n = array.length;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
      animations.push(['compare', i, i + 1]); // Compare i and i+1
      if (array[i] > array[i + 1]) {
        animations.push(['swap', i, array[i + 1], i + 1, array[i]]); // Swap i and i+1
        [array[i], array[i + 1]] = [array[i + 1], array[i]];
        swapped = true;
      }
    }
  } while (swapped);
  return animations;
}

export function mergeSort(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const auxiliaryArray = array.slice();
  mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, animations);
  return animations;
}

function mergeSortHelper(
  mainArray,
  startIdx,
  endIdx,
  auxiliaryArray,
  animations,
) {
  if (startIdx === endIdx) return;
  const middleIdx = Math.floor((startIdx + endIdx) / 2);
  mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, animations);
  mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, animations);
  doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
}

function doMerge(
  mainArray,
  startIdx,
  middleIdx,
  endIdx,
  auxiliaryArray,
  animations,
) {
  let k = startIdx;
  let i = startIdx;
  let j = middleIdx + 1;
  while (i <= middleIdx && j <= endIdx) {
    animations.push(['compare', i, j]); // Compare i and j
    if (auxiliaryArray[i] <= auxiliaryArray[j]) {
      animations.push(['overwrite', k, auxiliaryArray[i]]); // Overwrite k with auxiliaryArray[i]
      mainArray[k++] = auxiliaryArray[i++];
    } else {
      animations.push(['overwrite', k, auxiliaryArray[j]]); // Overwrite k with auxiliaryArray[j]
      mainArray[k++] = auxiliaryArray[j++];
    }
  }
  while (i <= middleIdx) {
    animations.push(['compare', i, i]); // Compare i with itself for highlighting
    animations.push(['overwrite', k, auxiliaryArray[i]]); // Overwrite k with auxiliaryArray[i]
    mainArray[k++] = auxiliaryArray[i++];
  }
  while (j <= endIdx) {
    animations.push(['compare', j, j]); // Compare j with itself for highlighting
    animations.push(['overwrite', k, auxiliaryArray[j]]); // Overwrite k with auxiliaryArray[j]
    mainArray[k++] = auxiliaryArray[j++];
  }
}

export function quickSort(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  quickSortHelper(array, 0, array.length - 1, animations);
  return animations;
}

function quickSortHelper(mainArray, start, end, animations) {
  if (start >= end) return;

  const pivotIdx = partition(mainArray, start, end, animations);
  quickSortHelper(mainArray, start, pivotIdx - 1, animations);
  quickSortHelper(mainArray, pivotIdx + 1, end, animations);
}

function partition(mainArray, start, end, animations) {
  const pivot = mainArray[end];
  let i = start - 1;

  for (let j = start; j < end; j++) {
    animations.push(['compare', j, end]); // Compare j with pivot
    if (mainArray[j] <= pivot) {
      i++;
      animations.push(['swap', i, mainArray[j], j, mainArray[i]]); // Swap i and j
      [mainArray[i], mainArray[j]] = [mainArray[j], mainArray[i]];
    }
  }
  animations.push(['swap', i + 1, mainArray[end], end, mainArray[i + 1]]); // Swap i+1 and pivot
  [mainArray[i + 1], mainArray[end]] = [mainArray[end], mainArray[i + 1]];
  return i + 1;
}
