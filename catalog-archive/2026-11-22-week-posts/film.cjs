// "Film" preset for Instagram: warm tone, faded blacks, soft vignette, fine grain. Free, deterministic.
const sharp = require('/Users/nadatlohi/dev/Shaklek/website/node_modules/sharp');
module.exports = async function film(src, out, { pos = 'centre', w = 1080, h = 1350, extract } = {}) {
  let img = sharp(src).rotate(); if (extract) img = img.extract(extract);
  const base = await img.resize(w, h, { fit: 'cover', position: pos })
    .recomb([[1.05, 0.02, 0], [0.01, 1.0, 0], [0, 0.02, 0.9]])
    .linear(0.9, 14).modulate({ saturation: 0.92 }).toBuffer();
  const noise = Buffer.alloc(w * h); for (let i = 0; i < noise.length; i++) noise[i] = 128 + Math.round((Math.random() - 0.5) * 46);
  const grain = await sharp(noise, { raw: { width: w, height: h, channels: 1 } }).blur(0.4).toColourspace('srgb').png().toBuffer();
  const vig = Buffer.from(`<svg width="${w}" height="${h}"><defs><radialGradient id="g" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.32"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  await sharp(base).composite([{ input: grain, blend: 'overlay', opacity: 0.5 }, { input: vig }]).jpeg({ quality: 92 }).toFile(out);
};
