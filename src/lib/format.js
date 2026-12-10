import { INITIAL_SOL_AMOUNT, STORAGE_KEY } from "./config.js";

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const solFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 4,
});

export function formatUsd(value) {
  return usdFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatSol(value) {
  return solFormatter.format(Number.isFinite(value) ? value : 0);
}

export function loadSolAmount() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SOL_AMOUNT;
    const parsed = Number.parseFloat(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return INITIAL_SOL_AMOUNT;
    return parsed;
  } catch {
    return INITIAL_SOL_AMOUNT;
  }
}

export function saveSolAmount(amount) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(amount));
    return true;
  } catch {
    return false;
  }
}

/** Dollar change that matches the given positive percentage. */
export function changeFromPercent(totalUsd, percent) {
  const changeUsd = totalUsd * (percent / (100 + percent));
  return { usd: changeUsd, percent };
}

export const DEMO_PREFIX = "demo-wallet";
