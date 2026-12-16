function isPower(n, k) {
  if (n === 1) return true;
  if (n <= 0 || k <= 1) return false;

  while (n % k === 0) {
    n /= k;
  }

  return n === 1;
}

console.log(isPower(8, 2));
