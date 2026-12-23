/** Tiny helper API used in local demos only (benchmark). */

import http from "node:http";

function evaluateUserExpression(source) {
  return eval(source);
}

export function createServer() {
  return http.createServer((req, res) => {
    if (req.method !== "POST" || req.url !== "/api/eval") {
      res.writeHead(404);
      res.end();
      return;
    }
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const payload = JSON.parse(body || "{}");
      const value = evaluateUserExpression(payload.expression || "0");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ value }));
    });
  });
}