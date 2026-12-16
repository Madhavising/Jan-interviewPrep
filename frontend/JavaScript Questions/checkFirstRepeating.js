// With Hash Map (without nested loops)
let str = "abca";

function checkFirstRepeating(str) {
  let freq = {};
  for (let i = 0; i < str.length; i++) {
    if (freq[str[i]]) {
      return str[i];
    } else {
      freq[str[i]] = 1;
    }
  }
}

console.log(checkFirstRepeating(str));

// With Nested Loops
function checkFirstRepeating(str) {
  let lower = str.toLowerCase();
  for (let i = 0; i <= lower.length - 1; i++) {
    for (let j = 0; j <= lower.length - 1; j++) {
      if (i !== j && lower[i] == lower[j]) {
        return str[i];
      }
    }
  }
}

let text1 = "Chekmate eagle";
console.log(checkFirstRepeating(text1));
