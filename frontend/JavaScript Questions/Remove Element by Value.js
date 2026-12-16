let arr = [3, 2, 2, 3, 4, 5];

function removeElementByValue(arr, value) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== value) {
      [arr[i], arr[count]] = [arr[count], arr[i]];
      count++;
    }
  }
  arr.length = count;
  return arr;
}

console.log(removeElementByValue(arr, 3));
