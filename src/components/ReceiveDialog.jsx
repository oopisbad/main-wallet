import { useMemo, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { DEMO_WALLET_ADDRESS } from "../lib/config.js";
import { buildFakeQr } from "../lib/fakeQr.js";
import useDismiss from "../hooks/useDismiss.js";
import SolanaIcon from "./SolanaIcon.jsx";

const QR_SIZE = 33;

export default function ReceiveDialog({ onClose }) {
  const [status, setStatus] = useState(null); // "copied" | "failed"
  const { closing, requestClose } = useDismiss(onClose);
  const grid = useMemo(() => buildFakeQr(DEMO_WALLET_ADDRESS, QR_SIZE), []);

  const modules = useMemo(() => {
    const cells = [];
    grid.forEach((row, y) => {
      row.forEach((on, x) => {
        if (on) cells.push(`${x}-${y}`);
      });
    });
    return cells;
  }, [grid]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_WALLET_ADDRESS);
      setStatus("copied");
      window.setTimeout(() => setStatus(null), 1600);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="sheet-layer">
      <div className={`modal-backdrop ${closing ? "is-closing" : ""}`} onClick={requestClose} />

      <div
        className={`sheet-card ${closing ? "is-closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="receive-title"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="receive-title"
              className="text-[16px] font-semibold tracking-[-0.01em] text-white"
            >
              Receive SOL
            </h2>
            <p className="mt-0.5 text-[12px] text-neutral-500">
              Show this code to the sender.
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close"
            className="icon-btn -mr-2 -mt-1 shrink-0"
          >
            <X size={19} strokeWidth={1.9} />
          </button>
        </div>

        <div className="mt-4 flex flex-col items-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#16351f] px-2.5 py-1 text-[10.5px] font-semibold text-[#5be08a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5be08a]" />
            Solana network
          </span>

          <div className="wallet-qr">
            <div className="relative h-full w-full">
              <svg
                viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
                className="h-full w-full"
                shapeRendering="crispEdges"
                role="img"
                aria-label="Wallet QR code"
              >
                <rect width={QR_SIZE} height={QR_SIZE} fill="#ffffff" />
                {modules.map((key) => {
                  const [x, y] = key.split("-").map(Number);
                  return (
                    <rect key={key} x={x} y={y} width="1" height="1" fill="#0b0b0b" />
                  );
                })}
              </svg>
              <div className="qr-logo">
                <SolanaIcon className="h-11 w-11" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.07] bg-ink-900 px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
            Wallet address
          </p>
          <p className="mt-1 break-all font-mono text-[12px] leading-relaxed text-white">
            {DEMO_WALLET_ADDRESS}
          </p>
        </div>

        <button
          type="button"
          onClick={copyAddress}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-[14px] font-semibold text-white transition active:scale-[0.98]"
        >
          {status === "copied" ? (
            <>
              <Check size={17} strokeWidth={2.4} />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} strokeWidth={2.2} />
              Copy address
            </>
          )}
        </button>

        {status === "failed" && (
          <p className="mt-2 text-center text-[11.5px] font-medium text-[#ff9a9a]">
            Copy failed. Select the address and copy it by hand.
          </p>
        )}

        <button
          type="button"
          onClick={requestClose}
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 text-[14px] font-semibold text-neutral-300 transition active:scale-[0.98]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
