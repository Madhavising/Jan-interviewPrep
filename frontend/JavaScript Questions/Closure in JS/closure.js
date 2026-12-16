// function parent() {
//   let count = 1;

//   function child1() {
//     count++;
//     console.log("Child1: ", count);
//   }
//   function child2() {
//     count++;
//     console.log("Child2: ", count);
//   }

//   return { child1, child2, count };
// }

// const account = parent();
// account.child1();
// account.child1();
// account.child2();

// console.log(account.count);


function outer() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const first = outer();

first();
first();

const second = outer();

second();
first();