let string = "hello";

function countFrequency(str) {
  let freq = {};
  for (let i = 0; i < str.length; i++) {
    if (freq[str[i]]) {
      freq[str[i]]++;
    } else if (str[i] === " ") {
      continue;
    } else {
      freq[str[i]] = 1;
    }
  }
  return freq;
}

console.log(countFrequency(string));
