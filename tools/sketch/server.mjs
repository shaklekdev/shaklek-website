// Shaklek sketch tool. The founder draws a design by hand (finger, Apple
// Pencil, mouse) over a mock-up photo or a blank figure; the drawing is saved
// in planning/styling/sketches/ and used as the reference image for the next
// generation (edit2.mjs IMAGE 2). Founder's request, 2026-11-21, after a day of
// paid generations that misread prose descriptions.
//
//   node tools/sketch/server.mjs        then open the printed URL
//
// Listens on the local network so an iPad or iPhone on the same Wi-Fi can
// draw. No dependencies. Serves only images from the allowed folders below and
// writes only into SAVE_DIR.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const BASE_DIRS = [
  "catalog-archive/2026-11-15-sfifa",
  "planning/styling/inspiration-cols-2026-11-21",
  "planning/styling/sketches",
];
const SAVE_DIR = path.join(ROOT, "planning/styling/sketches");
const PORT = Number(process.env.PORT || 4321);
const IMG = /\.(jpe?g|png)$/i;

fs.mkdirSync(SAVE_DIR, { recursive: true });

function listImages() {
  const out = [];
  for (const d of BASE_DIRS) {
    const abs = path.join(ROOT, d);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) {
      if (!IMG.test(f) || f.startsWith(".")) continue;
      out.push({ path: `${d}/${f}`, name: f, mtime: fs.statSync(path.join(abs, f)).mtimeMs });
    }
  }
  return out.sort((a, b) => b.mtime - a.mtime);
}

function safeImagePath(rel) {
  const abs = path.resolve(ROOT, rel);
  const ok = BASE_DIRS.some(d => abs.startsWith(path.join(ROOT, d) + path.sep));
  return ok && IMG.test(abs) && fs.existsSync(abs) ? abs : null;
}

function slug(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "dessin";
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(fs.readFileSync(new URL("./index.html", import.meta.url)));
  }
  if (req.method === "GET" && url.pathname === "/api/images") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(listImages().slice(0, 200)));
  }
  if (req.method === "GET" && url.pathname === "/img") {
    const abs = safeImagePath(url.searchParams.get("p") || "");
    if (!abs) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": /png$/i.test(abs) ? "image/png" : "image/jpeg" });
    return fs.createReadStream(abs).pipe(res);
  }
  if (req.method === "POST" && url.pathname === "/api/save") {
    let size = 0; const chunks = [];
    req.on("data", c => { size += c.length; if (size > 40e6) req.destroy(); else chunks.push(c); });
    req.on("end", () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
        const base = `${stamp}-${slug(body.name)}`;
        const png = (d) => Buffer.from(String(d).replace(/^data:image\/png;base64,/, ""), "base64");
        fs.writeFileSync(path.join(SAVE_DIR, `${base}.png`), png(body.composite));
        if (body.overlay) fs.writeFileSync(path.join(SAVE_DIR, `${base}-traits.png`), png(body.overlay));
        fs.writeFileSync(path.join(SAVE_DIR, `${base}.json`), JSON.stringify({
          name: body.name, note: body.note, base: body.base, legend: body.legend, saved: new Date().toISOString(),
        }, null, 2));
        console.log("saved", `planning/styling/sketches/${base}.png`);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true, file: `planning/styling/sketches/${base}.png` }));
      } catch (e) {
        res.writeHead(400); res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }
  res.writeHead(404); res.end();
});

server.listen(PORT, "0.0.0.0", () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter(i => i && i.family === "IPv4" && !i.internal).map(i => i.address);
  console.log(`Sur ce Mac :      http://localhost:${PORT}`);
  for (const ip of ips) console.log(`iPad / iPhone :   http://${ip}:${PORT}   (même Wi-Fi)`);
});
