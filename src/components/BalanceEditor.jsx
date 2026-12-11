import { useState } from "react";
import { SOL_USD_RATE } from "../lib/config.js";
import { formatUsd } from "../lib/format.js";
import useDismiss from "../hooks/useDismiss.js";

const AMOUNT_PATTERN = /^\d*\.?\d{0,9}$/;

export default function BalanceEditor({ initialAmount, onSave, onCancel }) {
  const [value, setValue] = useState(String(initialAmount));
  const { closing, requestClose } = useDismiss(onCancel);

  const parsed = value === "" || value === "." ? NaN : Number.parseFloat(value);
  const isValid = Number.isFinite(parsed) && parsed >= 0;
  const previewUsd = isValid ? parsed * SOL_USD_RATE : 0;

  const handleChange = (event) => {
    const next = event.target.value.replace(",", ".");
    if (AMOUNT_PATTERN.test(next)) setValue(next);
  };

  const submit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    onSave(parsed);
  };

  return (
    <div className="modal-layer">
      <div className={`modal-backdrop ${closing ? "is-closing" : ""}`} onClick={requestClose} />
      <form
        onSubmit={submit}
        className={`modal-card w-[min(340px,90vw)] rounded-[24px] border border-white/[0.07] bg-[#181818] p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] ${
          closing ? "is-closing" : ""
        }`}
        aria-labelledby="editor-title"
      >
        <h2
          id="editor-title"
          className="text-[16px] font-semibold tracking-[-0.01em] text-white"
        >
          Edit SOL balance
        </h2>
        <p className="mt-1 text-[12px] text-neutral-500">
          Enter a SOL quantity for this wallet.
        </p>

        <div className="mt-4 rounded-2xl border border-white/[0.07] bg-ink-900 px-3.5 py-3 focus-within:border-accent/60">
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={value}
              onChange={handleChange}
              inputMode="decimal"
              enterKeyHint="done"
              aria-label="SOL quantity"
              className="min-w-0 flex-1 bg-transparent text-[24px] font-semibold tracking-[-0.02em] text-white outline-none placeholder:text-neutral-600"
              placeholder="0.00"
            />
            <span className="shrink-0 text-[13px] font-semibold text-neutral-500">
              SOL
            </span>
          </div>
          <p className="mt-1 text-[11.5px] text-neutral-500">
            ≈ {formatUsd(previewUsd)}
          </p>
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={requestClose}
            className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 text-[14px] font-semibold text-neutral-300 transition active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className="flex-1 rounded-xl bg-accent py-2.5 text-[14px] font-semibold text-white transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
