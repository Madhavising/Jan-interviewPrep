let arr = [2, 6, 1, 8, 3, 9];
let x = 5;

function count(arr, x) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > x) {
      count++;
    }
  }
  return count;
}

console.log(count(arr, x));
