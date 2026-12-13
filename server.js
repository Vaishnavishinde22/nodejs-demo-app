
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html"
  });

  res.end(`
    <h1>Welcome to My DevOps Project!</h1>
    <h2>My First Node.js Application</h2>
    <p>Successfully created using GitHub.</p>
  `);
});

server.listen(3000, () => {
  console.log("Application is running!");
});
