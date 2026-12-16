const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Home Page");
  } else if (req.url === "/about") {
    res.setHeader("Content-Type", "application/json");

    const data = {
      name: "Vivek",
      role: "MERN Developer",
    };

    res.end(JSON.stringify(data));
  } else if (req.url === "/contact") {
    res.end("Contact Page");
  } else if (req.url === "/users" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");

    const users = [
      { id: 1, name: "Vivek" },
      { id: 2, name: "Rahul" },
    ];

    res.end(JSON.stringify(users));
  } else {
    res.statusCode = 404;
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server started on port 3000");
});
