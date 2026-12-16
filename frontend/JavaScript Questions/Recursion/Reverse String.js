function reverseString(str) {
  if (str.length === 0) return str[0];
  return str + reverseString(str[str.length - 1]);
}
let string = "Hellow";
console.log(reverseString(string));