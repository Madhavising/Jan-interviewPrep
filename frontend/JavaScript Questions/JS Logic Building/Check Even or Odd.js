function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return `Your ${num} is even`;
  } else {
    return `Your ${num} is odd`;
  }
}

let num = 1234;
console.log(checkEvenOdd(num));
