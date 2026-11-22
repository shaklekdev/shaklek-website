// Local edit on a MASTER photo: only the boxed region goes through the model,
// the face, hands and backdrop never do. Founder, 2026-11-22: "il faut un moyen
// de faire des retouches mais en ayant une bonne qualité from the start".
//
// Why: every full-frame Gemini edit re-renders the whole image. Chaining them
// on the white-skirt photo pushed the backdrop pinker each pass (R-G 7 -> 12)
// and deformed the face. A zoomed-crop edit pasted back fixed the skirt aakad
// first try where three full-frame edits had failed.
//
//   node local-edit.mjs --master M.jpg --box x,y,w,h --ref R.jpg --out O.jpg \
//        --prompt "..." [--patch x0,y0,x1,y1] [--model gemini-3-pro-image] [--feather 15] [--dry]
//
// --box    region of the master to send (pixels). Expanded to the nearest
//          aspect ratio Gemini accepts, so the result maps back 1:1.
// --patch  part of the box actually pasted back (box-relative pixels); default
//          the whole box minus a feather. Keep it tight around the change.
// --dry    crop and write <out>.crop-in.png only, no API call (free check).
// --from   reuse an already-paid crop result instead of calling the API (free re-paste).
//
// After the call it: resizes the result to the box, measures how much the
// UNCHANGED area moved (alignment), matches its colour to the master on that
// area (per-channel gain, so no pink drift is pasted in), pastes the patch with
// a feathered mask and prints the numbers. Always edit the master, never an
// image this script produced.
import fs from "node:fs";
import sharp from "sharp";

const a = Object.fromEntries(process.argv.slice(2).reduce((acc, v, i, arr) => {
  if (v.startsWith("--")) acc.push([v.slice(2), arr[i + 1] && !arr[i + 1].startsWith("--") ? arr[i + 1] : true]);
  return acc;
}, []));
for (const k of ["master", "box", "out"]) if (!a[k]) { console.error(`missing --${k}`); process.exit(1); }
if (!a.dry && !a.from && (!a.prompt || !a.ref)) { console.error("missing --prompt / --ref"); process.exit(1); }

const meta = await sharp(a.master).metadata();
let [bx, by, bw, bh] = a.box.split(",").map(Number);

// Snap the box to a supported aspect ratio by growing it, centred, clamped.
const RATIOS = ["1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9"];
const want = bw / bh;
const ratio = RATIOS.map(r => { const [p, q] = r.split(":").map(Number); return { r, v: p / q }; })
  .sort((x, y) => Math.abs(Math.log(x.v / want)) - Math.abs(Math.log(y.v / want)))[0];
if (ratio.v > want) { const nw = Math.round(bh * ratio.v); bx -= Math.round((nw - bw) / 2); bw = nw; }
else { const nh = Math.round(bw / ratio.v); by -= Math.round((nh - bh) / 2); bh = nh; }
bx = Math.max(0, Math.min(bx, meta.width - bw)); by = Math.max(0, Math.min(by, meta.height - bh));
if (bw > meta.width || bh > meta.height) { console.error("box too large for the image"); process.exit(1); }
console.log(`box ${bx},${by},${bw},${bh} ratio ${ratio.r}`);

const F = Number(a.feather || 15);
let [px0, py0, px1, py1] = a.patch ? a.patch.split(",").map(Number) : [F, F, bw - F, bh - F];

const crop = await sharp(a.master).extract({ left: bx, top: by, width: bw, height: bh }).removeAlpha().toBuffer();
const scale = 1536 / Math.max(bw, bh);
const cropIn = await sharp(crop).resize(Math.round(bw * scale), Math.round(bh * scale), { kernel: "lanczos3" }).png().toBuffer();
fs.writeFileSync(a.out + ".crop-in.png", cropIn);
if (a.dry) { console.log("dry run: wrote", a.out + ".crop-in.png"); process.exit(0); }

let rawOut;
if (a.from) rawOut = fs.readFileSync(a.from);
else {
const KEY = fs.readFileSync(new URL("../../.env.local", import.meta.url), "utf8")
  .split("\n").find(l => l.startsWith("GEMINI_API_KEY="))?.split("=").slice(1).join("=").trim();
const refBuf = await sharp(a.ref).png().toBuffer();
const body = {
  contents: [{ role: "user", parts: [
    { text: "IMAGE 1 -- close-up crop to edit. Keep the exact same framing, composition and everything not mentioned, pixel for pixel:" },
    { inline_data: { mime_type: "image/png", data: cropIn.toString("base64") } },
    { text: "IMAGE 2 -- reference only, do NOT edit it:" },
    { inline_data: { mime_type: "image/png", data: refBuf.toString("base64") } },
    { text: "ONE SINGLE PHOTOGRAPH, no panels, no grid. " + a.prompt },
  ] }],
  generationConfig: { imageConfig: { aspectRatio: ratio.r } },
};
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${a.model || "gemini-3-pro-image"}:generateContent`,
  { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": KEY }, body: JSON.stringify(body) });
const json = await res.json();
if (!res.ok) { console.error(JSON.stringify(json, null, 2)); process.exit(1); }
const part = (json?.candidates?.[0]?.content?.parts || []).find(p => p.inlineData || p.inline_data);
if (!part) { console.error("no image:", JSON.stringify(json).slice(0, 800)); process.exit(1); }
rawOut = Buffer.from((part.inlineData || part.inline_data).data, "base64");
fs.writeFileSync(a.out + ".crop-out.png", rawOut); // paid pixels: always kept
}

const W = bw, H = bh;
let edited = await sharp(rawOut).resize(W, H, { fit: "fill", kernel: "lanczos3" }).removeAlpha().raw().toBuffer();
const orig = await sharp(crop).raw().toBuffer();

// Outside the patch = should be unchanged: alignment + colour reference.
const outside = (x, y) => x < px0 || x > px1 || y < py0 || y > py1;
let diff = 0, n = 0; const so = [0, 0, 0], se = [0, 0, 0];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (outside(x, y)) {
  const i = (y * W + x) * 3; for (let c = 0; c < 3; c++) { so[c] += orig[i + c]; se[c] += edited[i + c]; diff += Math.abs(orig[i + c] - edited[i + c]); } n++;
}
const gain = n ? so.map((v, c) => v / Math.max(1, se[c])) : [1, 1, 1];
if (n) for (let i = 0; i < edited.length; i++) edited[i] = Math.max(0, Math.min(255, Math.round(edited[i] * gain[i % 3])));
diff = 0; // re-measure after colour matching: what is left is real movement, not tint
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (outside(x, y)) { const i = (y * W + x) * 3; for (let c = 0; c < 3; c++) diff += Math.abs(orig[i + c] - edited[i + c]); }
const mask = Buffer.alloc(W * H);
const ramp = (v, lo, hi) => (v < lo || v > hi ? 0 : Math.min(1, (v - lo) / F, (hi - v) / F));
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) mask[y * W + x] = Math.round(255 * ramp(x, px0, px1) * ramp(y, py0, py1));
const rgba = await sharp(edited, { raw: { width: W, height: H, channels: 3 } })
  .joinChannel(mask, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
await sharp(a.master).composite([{ input: rgba, left: bx, top: by }]).jpeg({ quality: 95 }).toFile(a.out);

const d = n ? diff / (n * 3) : NaN;
console.log(`wrote ${a.out}`);
console.log(`unchanged-area diff ${d.toFixed(2)} ${d > 6 ? "<- HIGH: the model moved the framing, check the seams" : "(ok)"}`);
console.log(`colour gain R ${gain[0].toFixed(3)} G ${gain[1].toFixed(3)} B ${gain[2].toFixed(3)}`);
