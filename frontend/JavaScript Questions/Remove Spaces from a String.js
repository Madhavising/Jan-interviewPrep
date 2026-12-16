let string = "Hey! My Name is Vivek";

function removeSpace(string) {
  let result = "";
  for (let i = 0; i <= string.length - 1; i++) {
    if (string[i] !== " ") {
      result += string[i];
    }
  }
  return result;
}

console.log(removeSpace(string));
