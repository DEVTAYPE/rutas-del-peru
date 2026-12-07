// Optimiza las fotos de assets-src/img/ → public/img/ (AVIF + WebP en 640/1024/1600/2400)
// Aplica el mismo tratamiento de color a todas para que parezcan de una misma sesión.
// Uso: npm run images
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src/img";
const OUT = "public/img";
const MANIFEST = "src/data/image-manifest.json";
const WIDTHS = [640, 1024, 1600, 2400];

// aspect: proporción final (ancho / alto). focusX / focusY: centro del recorte (0–1).
const IMAGES = [
  { id: "hero", file: "hero.jpg" }, // panorámica completa (escritorio)
  { id: "hero-mobile", file: "hero.jpg", aspect: 4 / 5, focusX: 0.45 },
  { id: "destino-cusco", file: "destino-cusco.jpg", aspect: 4 / 3, focusY: 0.405 },
  { id: "destino-paracas", file: "destino-paracas.jpg", aspect: 4 / 3, focusX: 0.5 },
  { id: "destino-amazonia", file: "destino-amazonia.jpg", aspect: 4 / 3, focusX: 0.5 },
  { id: "galeria-trekking", file: "galeria-trekking.jpg", aspect: 4 / 5, focusX: 0.58 },
  { id: "galeria-dunas", file: "galeria-dunas.jpg", aspect: 3 / 2 },
  { id: "galeria-rio", file: "galeria-rio.jpg", aspect: 4 / 5, focusX: 0.55 },
  { id: "galeria-cocina", file: "galeria-cocina.jpg", aspect: 1, focusX: 0.52 },
  { id: "galeria-terrazas", file: "galeria-terrazas.jpg", aspect: 3 / 2 },
];

// Tintes de la paleta B (sombras hacia `inverse`, luces hacia `background`)
const SHADOW_TINT = { r: 19, g: 40, b: 28, alpha: 0.12 };
const LIGHT_TINT = { r: 245, g: 241, b: 232, alpha: 0.1 };

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function cropBox(w, h, { aspect, focusX = 0.5, focusY = 0.5 }) {
  if (!aspect) return { left: 0, top: 0, width: w, height: h };
  if (w / h > aspect) {
    const cw = Math.round(h * aspect);
    return { left: clamp(Math.round(focusX * w - cw / 2), 0, w - cw), top: 0, width: cw, height: h };
  }
  const ch = Math.round(w / aspect);
  return { left: 0, top: clamp(Math.round(focusY * h - ch / 2), 0, h - ch), width: w, height: ch };
}

async function treat(input, box) {
  const base = sharp(input).rotate().extract(box);
  const { width, height } = box;
  const layer = (bg) => ({
    input: { create: { width, height, channels: 4, background: bg } },
    blend: "soft-light",
  });
  // 1) un poco más cálida, 2) saturación al 92 %, 3) contraste +5 %, 4) tintes suaves
  const graded = await base
    .recomb([
      [1.03, 0.02, 0],
      [0, 1, 0],
      [0, 0.02, 0.95],
    ])
    .modulate({ saturation: 0.92 })
    .linear(1.05, -6)
    .toBuffer();
  return sharp(graded).composite([layer(SHADOW_TINT), layer(LIGHT_TINT)]).toBuffer();
}

await mkdir(OUT, { recursive: true });
const manifest = {};

for (const img of IMAGES) {
  const input = path.join(SRC, img.file);
  const meta = await sharp(input).metadata();
  const box = cropBox(meta.width, meta.height, img);
  const graded = await treat(input, box);

  const widths = WIDTHS.filter((w) => w <= box.width);
  if (box.width < 2400 && !widths.includes(box.width)) widths.push(box.width);

  for (const w of widths) {
    const resized = sharp(graded).resize({ width: w, withoutEnlargement: true });
    await resized.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(OUT, `${img.id}-${w}.avif`));
    await resized.clone().webp({ quality: 72, effort: 6 }).toFile(path.join(OUT, `${img.id}-${w}.webp`));
  }
  manifest[img.id] = { width: box.width, height: box.height, widths };
  console.log(`${img.id}: ${box.width}x${box.height} → ${widths.join(", ")}`);

  if (img.id === "hero") {
    // Imagen para compartir (Open Graph), 1200×630
    await sharp(graded)
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile("src/app/opengraph-image.jpg");
  }
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`manifest → ${MANIFEST}`);
