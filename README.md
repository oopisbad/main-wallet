# Main Wallet

A mobile-first wallet interface simulation for Android. It is a visual demo only.
It does not connect to a wallet, a blockchain or a price API.

## Stack

- React + Vite
- Tailwind CSS
- Lucide React icons
- PWA manifest, service worker and PNG icons

## Run locally

```bash
npm install
npm run dev
```

Open the printed `http://127.0.0.1:5173` address. To see the phone layout, open
DevTools, then set the device toolbar to a Pixel or Galaxy phone.

Production build:

```bash
npm run build
npm run preview
```

## Settings

Edit `src/lib/config.js`:

- `SOL_USD_RATE` — local SOL/USD exchange rate (default `150`).
- `INITIAL_USD_BALANCE` — starting balance (default `951.23`).
- `INITIAL_SOL_AMOUNT` — derived from the balance and the rate.
- `CHANGE_PERCENT` — green change indicator percentage.
- `DEMO_WALLET_ADDRESS` — the fake Solana address that Receive shows.
- `TRANSFER_FEE_SOL` — the fixed network fee in the Send flow.

## How it works

- **Receive** opens a sheet with a demo QR code, the demo address and a copy
  button. The QR code is decorative and does not scan.
- **Send** opens a local transfer flow: recipient, amount, review, short
  sending state, then a receipt with a demo transaction signature. The amount
  and fee are removed from the local balance and stored in `localStorage`.
  Nothing leaves the device.
- **Swap**, **Buy**, search, expand, tokens and nav show:
  "You are in opsec mode, cannot interact with blockchain".
- Tap the large USD balance **5 times in a row** (within 1.5 seconds between
  taps) to open the balance editor. Enter a SOL quantity and press Save.
  The SOL row and the main balance update together, and the quantity is stored
  in `localStorage` under `demo-wallet.sol-quantity`.
- The tap counter resets on scroll, on a drag, after activation and after a
  short pause.

## Deploy to Vercel (free)

No API key, token or account credential is needed. This is a static site.

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new> and import the repository.
3. Vercel detects Vite. Use build command `npm run build` and output directory
   `dist` if they are not filled in.
4. Press **Deploy**. The site is live on a free `*.vercel.app` address.

Without Git: install the Vercel CLI (`npm i -g vercel`), run `vercel` in this
folder, then `vercel --prod`. The CLI asks you to log in in a browser.

HTTPS is automatic. A PWA install needs HTTPS, so use the Vercel address rather
than a plain local network IP.

## Install on an Android Home Screen

1. Open the Vercel address in Chrome on the phone.
2. Tap the three-dot menu (top right).
3. Tap **Install app** (or **Add to Home screen**).
4. Confirm. The app opens in standalone mode, without the address bar.

The icons are in `public/icons`. Regenerate them with `npm run icons`.

## Notes

- All values are local and fictional. Nothing leaves the device.
- The service worker uses a network-first cache, so new deploys show up after a
  reload.
