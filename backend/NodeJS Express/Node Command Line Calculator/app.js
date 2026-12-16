const operation = process.argv[2];
const number1 = Number(process.argv[3]);
const number2 = Number(process.argv[4]);

function calculator(operation, number1, number2) {
  switch (operation) {
    case "add":
      return console.log(number1 + number2);
      break;
    case "sub":
      return console.log(number1 - number2);
      break;
    case "div":
      if (num2 === 0) {
        return console.log("Cannot divide by zero");
      } else {
        return console.log(num1 / num2);
      }
      break;
    case "mul":
      return console.log(number1 * number2);
      break;
    default:
      console.log("Invalid Operation");
  }
}

calculator(operation, number1, number2);


/* Example for the command:
node app.js add 1 2
node app.js sub 1 2
node app.js div 1 2
node app.js mul 1 2 */
