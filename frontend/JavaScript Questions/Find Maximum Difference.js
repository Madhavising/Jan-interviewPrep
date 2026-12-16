let arr = [2, 3, 10, 6, 4, 8, 1];

function findMax(arr) {
  if (arr.length < 2) return 0;
  let minSoFar = arr[0];
  let maxDiff = -Infinity;

  for (let i = 1; i < arr.length; i++) {
    let diff = arr[j] - minSoFar;
    if (diff > maxDiff) {
      maxDiff = diff;
    }

    if (arr[i] < minSoFar) {
      minSoFar = arr[i];
    }
  }
  return maxDiff;
}

console.log(findMax(arr));
