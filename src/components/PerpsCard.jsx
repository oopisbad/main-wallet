import { ChevronRight, Layers } from "lucide-react";

function SectionTitle({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group mb-2 flex items-center gap-1.5 px-1 text-[14px] font-semibold tracking-[-0.01em] text-white"
    >
      {children}
      <ChevronRight
        size={15}
        strokeWidth={2.2}
        className="text-neutral-500 transition-transform group-active:translate-x-0.5"
      />
    </button>
  );
}

export default function PerpsCard({ onBlocked }) {
  return (
    <section className="mt-6">
      <SectionTitle onClick={onBlocked}>Perps</SectionTitle>
      <button
        type="button"
        onClick={onBlocked}
        className="flex w-full items-center gap-3 rounded-[18px] border border-white/[0.04] bg-ink-750 px-3.5 py-3 text-left shadow-action transition active:scale-[0.99]"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2a2138] to-[#1a1424]">
          <Layers size={17} strokeWidth={2} className="text-accent-soft" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-white">
            More Power with Perps
          </span>
          <span className="mt-0.5 block truncate text-[11px] text-neutral-500">
            Trade with up to 40x leverage
          </span>
        </span>
      </button>
    </section>
  );
}
