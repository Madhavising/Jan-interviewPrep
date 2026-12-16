let str = "javasscript";

function findMax(str) {
  let freq = {};
  for (let i = 0; i < str.length; i++) {
    if (freq[str[i]]) {
      freq[str[i]]++;
    } else {
      freq[str[i]] = 1;
    }
  }

  console.log(freq);

  let max = 0;
  for (let key in freq) {
    if (freq[key] > max) {
      max = freq[key];
    }
  }

  console.log(max);

  let result = [];
  for (let value in freq) {
    if (freq[value] === max) {
      result.push(value);
    }
  }
  return result;
}

console.log(findMax(str));
