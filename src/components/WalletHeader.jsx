import { Maximize2, Search, Wallet } from "lucide-react";
import useFiveTaps from "../hooks/useFiveTaps.js";
import { formatUsd } from "../lib/format.js";

export default function WalletHeader({ balance, change, onOpenEditor, onBlocked }) {
  const tapHandlers = useFiveTaps(onOpenEditor);

  return (
    <div className="px-1">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#c4a5ff] via-[#8b5cf6] to-[#5b21b6] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
            <Wallet size={16} strokeWidth={2.2} className="text-white/95" />
          </div>
          <div className="leading-tight">
            <p className="text-[10.5px] font-medium tracking-wide text-neutral-500">
              @sn3ak3y
            </p>
            <h1 className="text-[16px] font-semibold tracking-[-0.01em] text-white">
              Sn3ak3y Wallet
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onBlocked}
            aria-label="Expand wallet"
            className="icon-btn"
          >
            <Maximize2 size={19} strokeWidth={1.9} />
          </button>
          <button
            type="button"
            onClick={onBlocked}
            aria-label="Search"
            className="icon-btn"
          >
            <Search size={20} strokeWidth={1.9} />
          </button>
        </div>
      </div>

      <div className="mt-5">
        <button
          type="button"
          {...tapHandlers}
          aria-label="Wallet balance"
          className="block w-full select-none rounded-xl text-left outline-none active:opacity-90"
        >
          <span
            key={balance}
            className="amount-tick block text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
          >
            {formatUsd(balance)}
          </span>
        </button>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-[14px] font-medium tracking-[-0.01em] text-positive">
            +{formatUsd(change.usd)}
          </span>
          <span className="rounded-md bg-[#16351f] px-1.5 py-[2px] text-[11.5px] font-semibold text-[#5be08a]">
            {change.percent.toFixed(2)}%
          </span>
        </div>
      </div>
    </div>
  );
}
