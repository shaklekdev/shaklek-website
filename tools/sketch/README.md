# Sketch tool (founder draws, Claude generates from the drawing)

`node tools/sketch/server.mjs` → http://localhost:4321 on the Mac, or the printed
`http://<ip>:4321` on an iPad/iPhone on the same Wi-Fi (Apple Pencil works; once a
pencil is used, finger touches are ignored so the palm doesn't draw).

She picks a tech-pack flat ("Patrons": planning/tailor-specs/*/v-front or v-back, grouped Chemises / Hauts / Robes / Pantalons / Abayas), a mock-up (or a blank page, or imports/photographs a paper sketch),
draws with: Sfifa (wide band with outline, colour = trim colour), Aakad (tap, or
drag for an evenly spaced column), Trait (shape/seam/length), Enlever (red),
Note (text on the image), plus a one-line explanation. "Enregistrer pour Claude"
writes to `planning/styling/sketches/`:
- `<date>-<name>.png` photo + drawing  → pass this as IMAGE 2 / reference
- `<date>-<name>-traits.png` drawing only (transparent)
- `<date>-<name>.json` her note, the base image, the legend of tools used

Generating from it: edit the SAME base image she drew on, with the sketch as the
reference and the legend in the label ("IMAGE 2 is the founder's drawing on this
same photo: outlined bands = sfifa exactly where drawn, dots = aakad, black line
= shape/seam, red = remove"). The drawing is aligned pixel for pixel with the
base, so placement no longer depends on prose.
