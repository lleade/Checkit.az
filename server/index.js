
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

  const pathname = new URL(req.url, "http://localhost").pathname;

  if (req.method === "GET" && pathname === "/") {
    return res.end(JSON.stringify(products));
  }

  const id = Number(pathname.slice(1));

  if (req.method === "GET" && Number.isInteger(id)) {
    const product = products[id] ?? products.find(
      (item) => item.id === id
    );

    if (product) {
      return res.end(JSON.stringify(product));
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(process.env.PORT || 3001, "0.0.0.0");
