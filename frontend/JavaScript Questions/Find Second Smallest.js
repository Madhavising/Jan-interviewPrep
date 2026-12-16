let arr = [8];

function findSmallest(arr) {
  let smallest = +Infinity;
  let second = +Infinity;

  if (arr.length === 1) {
    return `Not Possible`;
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      second = smallest;
      smallest = arr[i];
    } else if (arr[i] < second) {
      second = arr[i];
    }
  }
  return second;
}

console.log(findSmallest(arr));
