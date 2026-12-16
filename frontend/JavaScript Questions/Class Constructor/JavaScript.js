// function AndGateEmployee(name) {
//   this.name = name;
// }
// AndGateEmployee.prototype.sayHello = function () {
//   console.log(`Hello ${this.name}`);
// };

// const user = new AndGateEmployee("Vivek");
// console.log(user);

class AndGate {
  constructor(name) {
    this.name = name;
  }
  sayHello() {
    console.log(`Hello from ${this.name}`);
  }
}

// let otherUser = {
//   name: "Rahul",
// };

// otherUser.__proto__ = AndGate.prototype;

const user = new AndGate("Vivek");
console.log(user);
// console.log(user.sayHello);
// console.log(otherUser);
// console.log(otherUser.sayHello);
