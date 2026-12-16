function sumOfDigits(num) {
  let str = String(num);
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    sum += +str[i];
  }
  return sum;
}

let num = 1231213123;
console.log(sumOfDigits(num));
