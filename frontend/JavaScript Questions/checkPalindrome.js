/* Using two pointer 
Strings are immutable in JavaScript

This will never work in JS:

string[i] = string[j];

👉 You cannot modify a string by index.
Strings are read-only.
*/

let string = "Mom";

function isPalindrome(string) {
  let start = 0;
  let end = string.length - 1;

  while (start < end) {
    if (string[start] !== string[end]) {
      return false;
    }
    start++;
    end--;
  }
  return true;
}

console.log(isPalindrome(string));

/* Using split reverse and join

let string = "Mom";
function isPalindrome(string) {
  let newString = string.toLowerCase();
  let reverse = newString.split("").reverse().join("");

  if (reverse === newString) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome(string)); */

/* Using normal for loop

function checkPalindrome(string) {
  let reversestring = "";
  let lowerstring = string.toLowerCase();
  for (let i = lowerstring.length - 1; i >= 0; i--) {
    reversestring += lowerstring[i];
  }
  if (reversestring == lowerstring) {
    console.log(`Your string ${string} is a palindrome`);
  } else {
    console.log(`Your string ${string} is not a palindrome`);
  }
}

let text = "Mom";
checkPalindrome(text); */
