let mysql = require("mysql2/promise");
const {createServer} = require("node:http");

const hostname = "127.0.0.1";
const port = 3000;

const server = createServer((req,res) => {
  console.log(req.method, req.url);
  res.statusCode = 200
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5500");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end("Server Running on port 3000");
    return;
  }
  if (req.method === "POST" && req.url === "/api/data"){
    let body = ""
  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  req.on("end", () =>{
    const parsedData = JSON.parse(body)
    console.log("Received from frontend", parsedData)
    console.log(parsedData.password)
    res.end("Data Received")
  })
}
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});


server.listen(port, hostname, () =>{
console.log(`Server running at http://${hostname}:${port}/`);
});