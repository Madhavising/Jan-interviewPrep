let arr = [3, 2, 1, 3];

function removeElementbyIndex(arr, index) {
  for (let i = index; i < arr.length; i++) {
    arr[i] = arr[i + 1];
  }

  arr.length = arr.length-1
  return arr;
}

console.log(removeElementbyIndex(arr, 1));
