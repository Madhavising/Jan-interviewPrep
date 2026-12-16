let arr = [1, 1, 2, 2, 3];

function removeDuplicates(arr) {
  let freq = {};
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!freq[arr[i]]) {
      freq[arr[i]] = 1;
      result.push(Number(arr[i]));
    }
  }

  return result;
}

console.log(removeDuplicates(arr));
