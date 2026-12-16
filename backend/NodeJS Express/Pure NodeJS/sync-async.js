const fs = require ("fs")
const os = require ("os")

console.log(os.cpus().length)
// fs.writeFile("./test.txt", "Hello World Async!", (err) => {}) // Non-blocking

// fs.writeFileSync("./test.txt", "Hello World Sync!") //Blocking


//Sync - Blocking Operation
console.log('Sync test - 1')
const result = fs.readFileSync("./contacts.txt", "utf-8")
console.log(result)
console.log('Sync test - 2')

//Async - Non-blocking operation
console.log('Async test - 1')
fs.readFile("./contacts.txt", "utf-8", (err) => {
    console.log(result)
})
console.log('Async test - 2')
console.log('Async test - 3')
console.log('Async test - 4')