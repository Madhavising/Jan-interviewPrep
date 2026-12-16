function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length - 1; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

let string = "Hello World!";
console.log(countVowels(string));

/* Using Switch

function countVowels(str) {
  let count = 0;

  for (let ch of str.toLowerCase()) {
    switch (ch) {
      case "a":
      case "e":
      case "i":
      case "o":
      case "u":
        count++;
        break;
    }
  }

  return count;
} */

/* Using if condition

function countVowels(str) {
  let count = 0;

  for (let ch of str.toLowerCase()) {
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      count++;
    }
  }

  return count;
} */
