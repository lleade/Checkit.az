
import http from "node:http";
import { readFile } from "node:fs/promises";

const products = JSON.parse(
  await readFile(new URL("./db.json", import.meta.url), "utf8")
);

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const id = Number(req.url.slice(1));

  if (req.method === "GET" && req.url === "/") {
    res.end(JSON.stringify(products));
    return;
  }

  if (
    req.method === "GET" &&
    Number.isInteger(id) &&
    id >= 0 &&
    id < products.length
  ) {
    res.end(JSON.stringify(products[id]));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(process.env.PORT || 3001, "0.0.0.0");
