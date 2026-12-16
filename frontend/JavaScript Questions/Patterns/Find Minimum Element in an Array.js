let arr = [1, 2, 3, 4, 5];

function findMin(arr) {
  if (arr.length === 0) return;

  let min = +Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

console.log(findMin(arr));
