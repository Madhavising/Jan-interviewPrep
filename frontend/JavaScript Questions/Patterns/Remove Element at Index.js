let arr = [10, 20, 30, 40];

function removeElement(arr, index) {
  if (index < 0 || index > arr.length) return arr;

  for (let i = index; i < arr.length; i++) {
    arr[i] = arr[i + 1];
  }
  arr.length = arr.length - 1;
  return arr;
}

console.log(removeElement(arr, 3));
