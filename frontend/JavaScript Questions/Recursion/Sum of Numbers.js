function sumFun(n) {
  if (n === 0) {
    console.log("returning:", 0);
    return 0;
  }

  let result = n + sumFun(n - 1);
  console.log("returning:", result);
  return result;
}

console.log("final:", sumFun(5));
