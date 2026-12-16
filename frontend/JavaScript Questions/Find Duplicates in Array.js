let arr = [1, 2, 3, 2, 4, 1];

function findDuplicates(arr) {
  let obj = {};
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (obj[arr[i]]) {
      obj[arr[i]]++;
    } else {
      obj[arr[i]] = 1;
    }
  }

  for (let key in obj) {
    if (obj[key] > 1) {
      result.push(key);
    }
  }
  return result;
}

console.log(findDuplicates(arr));
