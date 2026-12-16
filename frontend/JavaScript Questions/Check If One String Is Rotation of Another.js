let s1 = "abcd";
let s2 = "cdab";

function checkString(s1, s2) {
  if (s1.length !== s2.length) return false;
  let s3 = s1 + s1;
  let window = 4;
  for (let i = 0; i < s3.length - 3; i++) {
    if (s3.slice(i, i + window) === s2) return true;
  }
  return false;
}

console.log(checkString(s1, s2));
