let arr = [1, 2, 3, 4, 5];

function Firstreverse(arr) {
  let start = 0;
  let last = arr.length - 1;

  while (start < last) {
    [arr[start], arr[last]] = [arr[last], arr[start]];

    start++;
    last--;
  }
  return arr;
}

function SecondReverse(arr, k) {
  let start = 0;
  let last = k - 1;

  while (start < last) {
    [arr[start], arr[last]] = [arr[last], arr[start]];

    start++;
    last--;
  }
  return arr;
}

function ThirdReverse(arr, k) {
  let start = k;
  let last = arr.length - 1;

  while (start < last) {
    [arr[start], arr[last]] = [arr[last], arr[start]];

    start++;
    last--;
  }

  return arr;
}
console.log(Firstreverse(arr));
console.log(SecondReverse(arr, 2));
console.log(ThirdReverse(arr, 2));