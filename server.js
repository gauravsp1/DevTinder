import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("Hello World Hello");
});

server.listen(3011, () => {
  console.log("Server is running on port 3011");
});
