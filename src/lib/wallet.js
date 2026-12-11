/**
 * Local helpers for the demo wallet. No blockchain call is made.
 */

const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const ADDRESS_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function isValidSolanaAddress(value) {
  return ADDRESS_PATTERN.test(String(value).trim());
}

export function shortenAddress(value, start = 4, end = 4) {
  const text = String(value);
  if (text.length <= start + end + 1) return text;
  return `${text.slice(0, start)}…${text.slice(-end)}`;
}

/** Makes a random, base58-shaped signature for the demo receipt. */
export function randomSignature(seedText = "") {
  let state = 0x9e3779b9;
  for (let i = 0; i < seedText.length; i += 1) {
    state = Math.imul(state ^ seedText.charCodeAt(i), 0x85ebca6b) >>> 0;
  }
  state = (state + Date.now()) >>> 0;

  let out = "";
  for (let i = 0; i < 88; i += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    out += BASE58[state % 58];
  }
  return out;
}
