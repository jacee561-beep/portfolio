// Local preview: serves public/ and runs the real src/worker.js on an in-memory database.
// Run from the repo root: node tools/dev_server.mjs   (http://127.0.0.1:5195)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import worker from "../src/worker.js";
const PUB = path.resolve("public"), PORT = 5195;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4", ".xml": "text/xml" };
const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync("migrations/0001_leads.sql", "utf8"));
const LEADS = { prepare(sql) { const s = db.prepare(sql); let a = []; return {
  bind(...x) { a = x; return this; }, async first(c) { const r = s.get(...a); return c ? r[c] : r; }, async run() { return s.run(...a); } }; } };
const ASSETS = { async fetch(req) {
  const p = path.join(PUB, decodeURIComponent(new URL(req.url).pathname));
  if (!p.startsWith(PUB)) return new Response("no", { status: 403 });
  const f = [p, p + ".html", path.join(p, "index.html")].find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
  const file = f || path.join(PUB, "404.html");
  return new Response(fs.readFileSync(file), { status: f ? 200 : 404, headers: { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" } });
} };
http.createServer(async (req, res) => {
  const body = await new Promise((ok) => { const c = []; req.on("data", (d) => c.push(d)).on("end", () => ok(Buffer.concat(c))); });
  const r = await worker.fetch(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers: req.headers, body: body.length ? body : undefined }), { LEADS, ASSETS });
  res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
}).listen(PORT, "127.0.0.1", () => console.log(`http://127.0.0.1:${PORT}`));
