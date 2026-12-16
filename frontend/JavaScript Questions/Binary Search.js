let arr = [1, 3, 5, 7, 9, 11, 13];
let target = 9;

function binarySearch(arr, target) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    let mid = (start + end) / 2;
    if (arr[mid] > target) {
      end = mid - 1;
    } else if (arr[mid] < target) {
      start = mid + 1;
    } else if (arr[mid] === target) {
      return mid;
    }
  }
  return -1;
}

console.log(binarySearch(arr, target));
