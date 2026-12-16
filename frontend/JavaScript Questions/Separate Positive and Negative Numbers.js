let arr = [-1, 2, -3, 4, 5];

function seperate(arr) {
  let negative = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      [arr[i], arr[negative]] = [arr[negative], arr[i]];
      negative++;
    }
  }
  return arr;
}

console.log(seperate(arr));
