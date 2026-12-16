let string = "apple banana apple mango banana apple banana banana";

function checkMaxWord(str) {
  let words = str.split(" ");
  let freq = {};
  console.log(words);
  for (let word of words) {
    freq[word] = freq[word] ? freq[word] + 1 : 1;
  }
  console.log(freq);

  let maxCount = 0;
  let maxWord = "";
  for (let key in freq) {
    if (freq[key] > maxCount) {
      maxCount = freq[key];
      maxWord = key;
    }
  }
  return maxWord;
}

console.log(checkMaxWord(string));
