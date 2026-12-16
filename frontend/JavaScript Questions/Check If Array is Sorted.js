/* ⚠️ Important: Arrays cannot be compared using `===`, so we compare elements one by one
      Array when assigned like this let newArr = arr points to the same reference and thus they are same
      To create a new array, we can use spread operator like [...arr]
*/

//Optimised Solution

let arr = [1, 12, 3, 4];

function checkSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}

console.log(checkSorted(arr));

/* Unoptimised Solution using sort

let arr = [1, 2, 3, 4];

function checkSorted(arr) {
  let newArr = [...arr].sort((a, b) => a - b);
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== newArr[i]) {
      return false;
    }
  }
  return true;
}

console.log(checkSorted(arr)); 
*/
