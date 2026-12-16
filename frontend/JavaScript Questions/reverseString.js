//Using two-pointer method

let string = "Hello";

function reverse(string) {
  let arr = string.split("");
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let a = arr[start];
    arr[start] = arr[end];
    arr[end] = a;

    start++;
    end--;
  }
  return (reverse = arr.join(""));
}
console.log(reverse(string));

/* let string = "Hello";

function reverse(string) {
  let reverse = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reverse += string[i];
  }
  return reverse;
}

console.log(reverse(string)); */
