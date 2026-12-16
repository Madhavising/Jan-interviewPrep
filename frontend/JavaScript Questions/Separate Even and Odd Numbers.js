let arr = [1, 2, 3, 4, 5, 6];

function seperateEvenOdd(arr) {
  let indexEven = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      [arr[i], arr[indexEven]] = [arr[indexEven], arr[i]];
      indexEven++;
    }
  }
  return arr;
}

console.log(seperateEvenOdd(arr));


/* function separateEvenOdd(arr) {
  let evens = [];
  let odds = [];

  for (let num of arr) {
    if (num % 2 === 0) evens.push(num);
    else odds.push(num);
  }

  return [...evens, ...odds];
}

console.log(separateEvenOdd([1, 2, 3, 4, 5, 6])); */