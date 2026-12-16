//Sliding window question

function checkIndex(pattern, text) {
  let windowsize = text.length;
  for (let i = 0; i < pattern.length; i++) {
    let window = pattern.slice(i, i + windowsize);
    if (window === text) {
      return i + 1;
    }
  }
  return -1;
}

let pattern = "My Birthday is in January";
let text = "in";
console.log(checkIndex(pattern, text));
