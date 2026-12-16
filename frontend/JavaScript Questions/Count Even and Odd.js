function countEvenOdd(arr) {
  let even = 0;
  let odd = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  }

  console.log("Even: ", even);
  console.log("Odd:", odd);
}

let arr = [1, 2, 3, 4, 5, 6];
countEvenOdd(arr);
