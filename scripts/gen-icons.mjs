/**
 * Generates the PWA icon PNGs with no external dependencies.
 * Run: npm run icons
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const SS = 4; // supersampling factor for smooth edges

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function renderIcon(size) {
  const W = size * SS;
  const buf = new Float32Array(W * W * 3);

  const put = (x, y, r, g, b, a) => {
    if (x < 0 || y < 0 || x >= W || y >= W || a <= 0) return;
    const i = (y * W + x) * 3;
    buf[i] = lerp(buf[i], r, a);
    buf[i + 1] = lerp(buf[i + 1], g, a);
    buf[i + 2] = lerp(buf[i + 2], b, a);
  };

  // Background: dark purple gradient plus a soft glow.
  for (let y = 0; y < W; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const t = clamp01((x / W) * 0.5 + (y / W) * 0.5);
      let r = lerp(0.082, 0.031, t);
      let g = lerp(0.051, 0.024, t);
      let b = lerp(0.133, 0.047, t);

      const dx = (x - W * 0.5) / W;
      const dy = (y - W * 0.42) / W;
      const glow = Math.max(0, 1 - Math.hypot(dx, dy) / 0.55);
      const strength = glow * glow * 0.3;
      r = lerp(r, 0.42, strength);
      g = lerp(g, 0.25, strength);
      b = lerp(b, 0.75, strength);

      const i = (y * W + x) * 3;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
    }
  }

  const roundedRect = (x0, y0, w, h, radius, color) => {
    const [cr, cg, cb, ca] = color;
    for (let y = Math.floor(y0); y < y0 + h; y += 1) {
      for (let x = Math.floor(x0); x < x0 + w; x += 1) {
        const px = x + 0.5;
        const py = y + 0.5;
        const cx = Math.min(Math.max(px, x0 + radius), x0 + w - radius);
        const cy = Math.min(Math.max(py, y0 + radius), y0 + h - radius);
        if (Math.hypot(px - cx, py - cy) <= radius) put(x, y, cr, cg, cb, ca);
      }
    }
  };

  const circle = (cx, cy, radius, color) => {
    const [cr, cg, cb, ca] = color;
    for (let y = Math.floor(cy - radius); y < cy + radius; y += 1) {
      for (let x = Math.floor(cx - radius); x < cx + radius; x += 1) {
        if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= radius) {
          put(x, y, cr, cg, cb, ca);
        }
      }
    }
  };

  // Wallet body, vertical purple gradient.
  const bx = 0.19 * W;
  const by = 0.3 * W;
  const bw = 0.62 * W;
  const bh = 0.4 * W;
  const br = 0.095 * W;

  for (let y = Math.floor(by); y < by + bh; y += 1) {
    const t = (y - by) / bh;
    const r = lerp(0.72, 0.4, t);
    const g = lerp(0.55, 0.21, t);
    const b = lerp(1.0, 0.83, t);
    for (let x = Math.floor(bx); x < bx + bw; x += 1) {
      const px = x + 0.5;
      const py = y + 0.5;
      const cx = Math.min(Math.max(px, bx + br), bx + bw - br);
      const cy = Math.min(Math.max(py, by + br), by + bh - br);
      if (Math.hypot(px - cx, py - cy) <= br) put(x, y, r, g, b, 1);
    }
  }

  // Card slot near the top of the wallet.
  roundedRect(0.28 * W, 0.365 * W, 0.34 * W, 0.075 * W, 0.035 * W, [0.09, 0.045, 0.15, 0.3]);

  // Clasp.
  circle(0.7 * W, 0.5 * W, 0.083 * W, [0.07, 0.035, 0.12, 1]);
  circle(0.7 * W, 0.5 * W, 0.031 * W, [0.89, 0.83, 1, 1]);

  // Downsample.
  const out = Buffer.alloc(size * size * 4);
  const area = SS * SS;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let sy = 0; sy < SS; sy += 1) {
        for (let sx = 0; sx < SS; sx += 1) {
          const i = ((y * SS + sy) * W + (x * SS + sx)) * 3;
          r += buf[i];
          g += buf[i + 1];
          b += buf[i + 2];
        }
      }
      const o = (y * size + x) * 4;
      out[o] = Math.round((r / area) * 255);
      out[o + 1] = Math.round((g / area) * 255);
      out[o + 2] = Math.round((b / area) * 255);
      out[o + 3] = 255;
    }
  }
  return out;
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePng(size, rgba) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // RGBA
  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const targets = [
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
  ["public/icons/maskable-512.png", 512],
  ["public/icons/apple-touch-icon.png", 180],
];

for (const [file, size] of targets) {
  const path = resolve(process.cwd(), file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, encodePng(size, renderIcon(size)));
  console.log(`created ${file} (${size}x${size})`);
}
