// analyzeArr.js
export function AnalyzeArr(arr) {
  const sum = arr.reduce((acc, num) => acc + num, 0);
  return {
    lengths: arr.length,
    average: sum / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
  };
}
