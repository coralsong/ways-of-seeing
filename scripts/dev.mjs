// Local preview with a working board: serves the site and /api/posts (posts kept in memory).
//   node scripts/dev.mjs          -> http://localhost:8765
// Set ADMIN_KEY=… to try deleting any post with ?admin=… in the URL.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import handler from "../api/posts.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.PORT) || 8765;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".json": "application/json", ".md": "text/markdown; charset=utf-8" };

http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path === "/api/posts") return handler(req, res);
  const file = normalize(join(root, path.endsWith("/") ? path + "index.html" : path));
  if (!file.startsWith(root) || file.includes("/api/") || file.includes("/node_modules/")) { res.writeHead(404); return res.end(); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(body);
  } catch { res.writeHead(404); res.end("Not found"); }
}).listen(port, () => console.log(`Ways of Seeing on http://localhost:${port} (board in memory)`));
