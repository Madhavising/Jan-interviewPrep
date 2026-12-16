function sumOfSquares(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i * i;
  }
  return sum;
}
let num = 8;
console.log(sumOfSquares(num));
