const fs = require ('fs') // we are not using ./fs because fs module is built-in in Node JS

fs.writeFileSync("./text.txt", "Hello World!!") //Sync

fs.writeFile("./test.txt", "Hello from Async - non blocking operation", (err) => {}) //Async

const result = fs.readFileSync("./contact.txt", "utf-8") //Read file
console.log(result)

fs.appendFileSync ("./test.txt", `Hey There \n`)
fs.cpSync ("./text.txt", "./Vivek.txt")
console.log(fs.statSync("./text.txt"))
fs.mkdirSync("new-dir/sub/more-sub", {recursive: true})