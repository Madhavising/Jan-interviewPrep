let arr = [1, 4, 2, 3];

function checkDuplicate() {
  let freq = {};
  for (let i of arr) {
    if (freq[i]) {
      return true;
    } else {
      freq[i] = 1;
    }
  }
  return false;
}

console.log(checkDuplicate(arr));
