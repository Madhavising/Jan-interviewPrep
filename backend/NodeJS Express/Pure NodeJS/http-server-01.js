const http = require('http')
const fs = require('fs')


const myserver = http.createServer ( (req, res) => {
    const log = `${Date.now()}: ${req.url} Data Received \n`
    fs.appendFile("log.txt", log, (err, data) => {
        switch(req.url)
        {
            case '/': res.end("Homepage")
            break
            case '/about': res.end("About Page")
            break
            default: res.end("404 Page not found")
        }
    //   res.end("Hello from the Server")
    })
//    console.log(req)
   
} )

myserver.listen(8000, () => {
    console.log("Server started")
})