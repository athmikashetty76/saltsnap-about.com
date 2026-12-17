// Downloads placeholder photography (Unsplash License) and exports it at the
// sizes the design needs. Replace any file in public/images with an original
// Salt Snap photo of the same name and dimensions — no code changes needed.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("public/images");

// [file, unsplashId, width, height, position]
// position: sharp gravity keyword, or a 0–1 number = vertical focus for tall sources
const jobs = [
  ["hero-food.webp", "1533777857889-4be7c70b33f7", 1600, 2000, "right"],
  ["bengaluru-portrait.webp", "1539571696357-5a69c17a67c6", 1200, 1500, "attention"],
  ["mangaluru-coast.webp", "1519046904884-53103b34b206", 1200, 900, "centre"],
  ["featured-video.webp", "1522202176988-66273c2fd55f", 2400, 1350, "centre"],
  ["thumb-seafood.webp", "1555939594-58d7cb561ad1", 640, 360, "centre"],
  ["thumb-students.webp", "1529156069898-49953e39b3ac", 640, 360, "centre"],
  ["thumb-welcome.webp", "1517841905240-472988babdf9", 640, 360, 0.12],
  ["thumb-pav.webp", "1606491956689-2ea866880c84", 640, 360, "centre"],
  ["cat-food.webp", "1563379091339-03b21ab4a4f8", 900, 1200, "centre"],
  ["cat-voxpop.webp", "1590602847861-f357a9332bbc", 900, 1200, "centre"],
  ["cat-entertainment.webp", "1501281668745-f7f57925c3b4", 900, 1200, "centre"],
  ["cat-lifestyle.webp", "1506461883276-594a12b11cf3", 900, 1200, "centre"],
  ["creator-1.webp", "1494790108377-be9c29b29330", 600, 600, "attention"],
  ["creator-2.webp", "1500648767791-00dcc994a43e", 600, 600, "attention"],
  ["creator-3.webp", "1544005313-94ddf0286df2", 600, 600, "attention"],
  ["creator-4.webp", "1506794778202-cad84cf45f1d", 600, 600, "attention"],
  ["creator-5.webp", "1580489944761-15a19d654956", 600, 600, "attention"],
  ["creator-6.webp", "1507003211169-0a1dd7228f2d", 600, 600, "attention"],
  ["creator-7.webp", "1438761681033-6461ffad8d80", 600, 600, "attention"],
  ["creator-8.webp", "1611590027211-b954fd027b51", 600, 600, "attention"],
  ["about-production.webp", "1574717024653-61fd2cf4d44d", 1200, 1500, "centre"],
  ["about-temple.webp", "1582510003544-4d00b7f74220", 1200, 900, "centre"],
  ["about-team.webp", "1511632765486-a01980e01a18", 1200, 900, "centre"],
  ["journey-banner.webp", "1602216056096-3b40cc0c9944", 2520, 1080, "centre"],
  ["collab-team.webp", "1485846234645-a62644f84728", 1200, 900, "centre"],
  ["og-image.jpg", "1533777857889-4be7c70b33f7", 1200, 630, "right"],
];

// Originals are fetched into .image-cache/ first (see README: `npm run images`),
// because the build machine may sit behind a proxy that Node's fetch ignores.
async function get(id) {
  return fs.readFile(path.resolve(".image-cache", `${id}.jpg`));
}

await fs.mkdir(OUT, { recursive: true });
const cache = new Map();
for (const [file, id, w, h, pos] of jobs) {
  if (!cache.has(id)) cache.set(id, await get(id));
  let img;
  if (typeof pos === "number") {
    const meta = await sharp(cache.get(id)).resize({ width: w }).toBuffer({ resolveWithObject: true });
    const top = Math.round((meta.info.height - h) * pos);
    img = sharp(meta.data).extract({ left: 0, top, width: w, height: h });
  } else {
    img = sharp(cache.get(id)).resize(w, h, { fit: "cover", position: pos });
  }
  const out = path.join(OUT, file);
  if (file.endsWith(".jpg")) await img.jpeg({ quality: 82 }).toFile(out);
  else await img.webp({ quality: 80 }).toFile(out);
  console.log("✓", file);
}

// Transparent camera cutout: the source is shot on near-white. Flood-fill the
// light background from the image border (so white lettering on the camera is
// kept), then feather the edge one pixel.
{
  const src = await get("1502920917128-1aa500764cbd");
  const { data, info } = await sharp(src).resize(1600).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const isBg = (p) => {
    const r = data[p * 4], g = data[p * 4 + 1], b = data[p * 4 + 2];
    return Math.min(r, g, b) > 150 && Math.max(r, g, b) - Math.min(r, g, b) < 26;
  };
  const seen = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p] || !isBg(p)) continue;
    seen[p] = 1;
    const x = p % W, y = (p / W) | 0;
    if (x > 0) stack.push(p - 1);
    if (x < W - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - W);
    if (y < H - 1) stack.push(p + W);
  }
  for (let p = 0; p < W * H; p++) {
    if (seen[p]) data[p * 4 + 3] = 0;
    else {
      // feather: pixels touching background get partial alpha
      const n = (seen[p - 1] | 0) + (seen[p + 1] | 0) + (seen[p - W] | 0) + (seen[p + W] | 0);
      if (n) data[p * 4 + 3] = 255 - n * 50;
    }
  }
await sharp(data, { raw: info })
    .trim({ threshold: 1 })
    .resize(1200, 900, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, "camera-cutout.png"));
  console.log("✓ camera-cutout.png");
}
