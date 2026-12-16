let string = "aabbcdd";

function checkFirstNonRepeating(str) {
  let obj = {};

  for (let i = 0; i < str.length; i++) {
    obj[str[i]] = obj[str[i]] ? obj[str[i]] + 1 : 1;
  }

  console.log(obj);

  for (let char of str) {
    if (obj[char] === 1) return char;
  }

  return null;
}

console.log(checkFirstNonRepeating(string));
