function findDuplicate(arr) {
  let newarr = [];
  let obj = {};
  for (let i = 0; i < arr.length; i++) {
    if (obj[arr[i]]) {
      obj[arr[i]]++;
    } else {
      obj[arr[i]] = 1;
    }
  }
  console.log(obj);
  for (let key in obj) {
    if (obj[key] != 1) {
      newarr.push(key);
    }
  }
  return newarr;
}

array = [1, 2, 3, 4, 5, 6, 1, 2, 5];
console.log(findDuplicate(array));
