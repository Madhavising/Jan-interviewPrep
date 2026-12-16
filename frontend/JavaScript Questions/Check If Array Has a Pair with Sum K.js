let arr = [1, 2, 3, 4, 6];
let k = 6;

function findSum(arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === k) {
      return [arr[left], arr[right]];
    } else if (sum > k) {
      right--;
    } else {
      left++;
    }
  }
  return null;
}

console.log(findSum(arr, k));
