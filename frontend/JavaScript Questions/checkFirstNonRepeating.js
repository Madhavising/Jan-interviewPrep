// Without nested for loop
let string = "aabbcdd";

function checkFirstNonRepeating(str) {
  let obj = {};
  for (let i = 0; i < str.length; i++) {
    if (obj[str[i]]) {
      obj[str[i]]++;
    } else {
      obj[str[i]] = 1;
    }
  }

  for (let i = 0; i < str.length; i++) {
    if (obj[str[i]] === 1) {
      return str[i];
    }
  }
}

console.log(checkFirstNonRepeating(string));

//First Non-Repeating Character

function findNonRepeating(string) {
  for (let i = 0; i <= string.length - 1; i++) {
    let isUnique = true;
    for (let j = 0; j <= string.length - 1; j++) {
      if (i != j && string[i] == string[j]) {
        isUnique = false;
        break;
      }
    }
    if (isUnique) {
      return string[i];
    }
  }
}

let text = "inntterview";
console.log(findNonRepeating(text));
