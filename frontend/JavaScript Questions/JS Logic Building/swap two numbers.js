function swapNumbers(a, b) {
  return [b, a];
}

let a = 10;
let b = 40;

[a, b] = swapNumbers(a, b);
console.log("a =", a, ", b =", b);
