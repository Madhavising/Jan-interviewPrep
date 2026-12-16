//Using Math function
function findClosest(a, b) {
  let right = 0;
  let left = 0;
  left = Math.floor(a / b) * b;
  right = left + b;
  if (right % b > left % b) {
    return right;
  } else {
    return left;
  }
}

let a = -15;
let b = 6;
console.log(findClosest(a, b));

// Using loop

// function findClosest(a, b) {
//   let right = 0;
//   let left = 0;
//   for (let i = a; i <= i + b; i++) {
//     if (i % b === 0) {
//       right = i;
//       break;
//     }
//   }
//   for (let i = a; i >= i - b; i--) {
//     if (i % b === 0) {
//       left = i;
//       break;
//     }
//   }

//   if (right % b > left % b) {
//     return right;
//   } else {
//     return left;
//   }
// }

// let a = 13;
// let b = 4;
// console.log(findClosest(a, b));
