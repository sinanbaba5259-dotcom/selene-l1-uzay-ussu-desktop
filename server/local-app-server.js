"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 4880);
const RENDERER_DIR = path.join(__dirname, "..", "renderer");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8"
};

const server = http.createServer((req, res) => {
  const reqPath = (req.url || "/").split("?")[0];
  const rel = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
  const fullPath = path.resolve(RENDERER_DIR, rel);

  if (!fullPath.startsWith(RENDERER_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Yasak");
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Dosya bulunamadi");
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`SELENE-L1 Uzay Ussu & AEGIS Kalkan hazir: http://127.0.0.1:${PORT}`);
});
