let arr = [10, 20, 50, 30, 40];

function reverseArray(arr) {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let third = arr[end];
    arr[end] = arr[start];
    arr[start] = third;
    start++;
    end--;
  }
  return arr;
}

console.log(reverseArray(arr));
