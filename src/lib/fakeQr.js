/**
 * Builds a deterministic, decorative QR-like grid.
 * It looks like a QR code but it does not encode data and cannot be scanned.
 */

const FINDER = 7;

function hashSeed(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildFakeQr(seed, size = 33) {
  const grid = Array.from({ length: size }, () => Array(size).fill(false));
  const random = mulberry32(hashSeed(String(seed)));

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      grid[y][x] = random() < 0.48;
    }
  }

  const set = (x, y, value) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    grid[y][x] = value;
  };

  // Quiet ring around each corner finder pattern.
  const clear = (ox, oy) => {
    for (let y = -1; y <= FINDER; y += 1) {
      for (let x = -1; x <= FINDER; x += 1) set(ox + x, oy + y, false);
    }
  };

  const finder = (ox, oy) => {
    clear(ox, oy);
    for (let y = 0; y < FINDER; y += 1) {
      for (let x = 0; x < FINDER; x += 1) {
        const border =
          x === 0 || y === 0 || x === FINDER - 1 || y === FINDER - 1;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        set(ox + x, oy + y, border || core);
      }
    }
  };

  finder(0, 0);
  finder(size - FINDER, 0);
  finder(0, size - FINDER);

  // Timing lines.
  for (let i = FINDER + 1; i < size - FINDER - 1; i += 1) {
    set(i, 6, i % 2 === 0);
    set(6, i, i % 2 === 0);
  }

  // Alignment pattern near the bottom right corner.
  const ax = size - 9;
  const ay = size - 9;
  for (let y = 0; y < 5; y += 1) {
    for (let x = 0; x < 5; x += 1) {
      const border = x === 0 || y === 0 || x === 4 || y === 4;
      set(ax + x, ay + y, border || (x === 2 && y === 2));
    }
  }

  return grid;
}
