let arr = [1, 3, 0, 0, 3];

function moveZeroatEnd(arr) {
  let index = 0; //count of non-zero
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[index], arr[i]] = [arr[i], arr[index]];
      index++;
    }
  }
  return arr;
}

console.log(moveZeroatEnd(arr));

/* let arr = [0, 1, 0, 0, 13, 3, 12];

function moveZeros(arr) {
  let count = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === 0) {
      arr.splice(i, 1);
      count++;
    }
  }

  console.log(arr);

  for (let i = 1; i <= count; i++) {
    arr.push(0);
  }

  return arr;
}

console.log(moveZeros(arr)); */

/* function moveZeros(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      result.push(arr[i]);
    }
  }

  let zeros = arr.length - result.length;

  for (let i = 1; i <= zeros; i++) {
    result.push(0);
  }

  return result;
}

console.log(moveZeros(arr));
 */
