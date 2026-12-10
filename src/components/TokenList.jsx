import { ChevronRight } from "lucide-react";
import SolanaIcon from "./SolanaIcon.jsx";
import { formatSol, formatUsd } from "../lib/format.js";

export default function TokenList({ solAmount, usdValue, change, onBlocked }) {
  return (
    <section className="mt-6">
      <button
        type="button"
        onClick={onBlocked}
        className="group mb-2 flex items-center gap-1.5 px-1 text-[14px] font-semibold tracking-[-0.01em] text-white"
      >
        Tokens
        <ChevronRight
          size={15}
          strokeWidth={2.2}
          className="text-neutral-500 transition-transform group-active:translate-x-0.5"
        />
      </button>

      <button
        type="button"
        onClick={onBlocked}
        className="flex w-full items-center gap-3 rounded-[18px] border border-white/[0.04] bg-ink-750 px-3 py-3 text-left shadow-action transition active:scale-[0.99]"
      >
        <SolanaIcon className="h-10 w-10 shrink-0" />

        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-semibold tracking-[-0.01em] text-white">
            Solana
          </span>
          <span className="mt-0.5 block text-[11.5px] font-medium text-neutral-500">
            {formatSol(solAmount)} SOL
          </span>
        </span>

        <span className="shrink-0 text-right">
          <span className="block text-[14px] font-semibold tracking-[-0.01em] text-white">
            {formatUsd(usdValue)}
          </span>
          <span className="mt-0.5 block text-[11.5px] font-medium text-positive">
            +{formatUsd(change.usd)}
          </span>
        </span>
      </button>
    </section>
  );
}
