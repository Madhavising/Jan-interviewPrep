let str = "js is easy js is fun";

function checkFreq(str) {
  let result = {};
  let arr = str.split(" ");
  for (let i = 0; i < arr.length; i++) {
    if (result[arr[i]]) {
      result[arr[i]]++;
    } else {
      result[arr[i]] = 1;
    }
  }
  return result;
}

console.log(checkFreq(str));
