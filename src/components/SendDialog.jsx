import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, Loader2, X } from "lucide-react";
import { SOL_USD_RATE, TRANSFER_FEE_SOL } from "../lib/config.js";
import { formatSol, formatUsd } from "../lib/format.js";
import {
  isValidSolanaAddress,
  randomSignature,
  shortenAddress,
} from "../lib/wallet.js";

const AMOUNT_PATTERN = /^\d*\.?\d{0,9}$/;
const PERCENTS = [25, 50, 75, 100];

function FieldError({ children }) {
  if (!children) return null;
  return (
    <p className="mt-1.5 text-[11.5px] font-medium text-[#ff9a9a]">{children}</p>
  );
}

function ReviewRow({ label, value, hint }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <span className="shrink-0 text-[12.5px] text-neutral-500">{label}</span>
      <span className="text-right text-[13px] font-semibold text-white">
        {value}
        {hint && (
          <span className="mt-0.5 block text-[11px] font-medium text-neutral-500">
            {hint}
          </span>
        )}
      </span>
    </div>
  );
}

export default function SendDialog({ balance, onSend, onClose }) {
  const [step, setStep] = useState("form");
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState({});
  const [signature, setSignature] = useState("");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const parsed = amount === "" || amount === "." ? NaN : Number.parseFloat(amount);
  const usdValue = Number.isFinite(parsed) ? parsed * SOL_USD_RATE : 0;
  const spent = (Number.isFinite(parsed) ? parsed : 0) + TRANSFER_FEE_SOL;
  const maxSendable = Math.max(0, balance - TRANSFER_FEE_SOL);
  const trimmedAddress = address.trim();

  const handleAddress = (event) => {
    setAddress(event.target.value);
    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
  };

  const handleAmount = (event) => {
    const next = event.target.value.replace(",", ".");
    if (!AMOUNT_PATTERN.test(next)) return;
    setAmount(next);
    if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const applyPercent = (percent) => {
    const raw = (maxSendable * percent) / 100;
    setAmount(String(Number(raw.toFixed(6))));
    setErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const next = {};
    if (!isValidSolanaAddress(trimmedAddress)) {
      next.address = "Enter a valid Solana address.";
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      next.amount = "Enter an amount above zero.";
    } else if (spent > balance) {
      next.amount = "Amount is more than the available balance.";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setStep("review");
  };

  const confirm = () => {
    setStep("sending");
    timerRef.current = window.setTimeout(() => {
      setSignature(randomSignature(trimmedAddress + amount));
      onSend(parsed);
      setStep("sent");
    }, 1400);
  };

  const copySignature = async () => {
    try {
      await navigator.clipboard.writeText(signature);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const titles = {
    form: "Send SOL",
    review: "Review transfer",
    sending: "Sending",
    sent: "Transfer complete",
  };

  return (
    <div className="sheet-layer">
      <div
        className="modal-backdrop"
        onClick={step === "sending" ? undefined : onClose}
      />

      <div
        className="sheet-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="send-title"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15" />

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-1">
            {step === "review" && (
              <button
                type="button"
                onClick={() => setStep("form")}
                aria-label="Back"
                className="icon-btn -ml-2 shrink-0"
              >
                <ArrowLeft size={19} strokeWidth={2} />
              </button>
            )}
            <h2
              id="send-title"
              className="truncate text-[16px] font-semibold tracking-[-0.01em] text-white"
            >
              {titles[step]}
            </h2>
          </div>
          {step !== "sending" && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="icon-btn -mr-2 shrink-0"
            >
              <X size={19} strokeWidth={1.9} />
            </button>
          )}
        </div>

        {step === "form" && (
          <form className="mt-4" onSubmit={submitForm} noValidate>
            <label
              htmlFor="send-address"
              className="text-[12px] font-medium text-neutral-400"
            >
              Recipient
            </label>
            <input
              id="send-address"
              value={address}
              onChange={handleAddress}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Solana address"
              aria-invalid={Boolean(errors.address)}
              className="field mt-1.5 font-mono text-[12.5px]"
            />
            <FieldError>{errors.address}</FieldError>

            <label
              htmlFor="send-amount"
              className="mt-4 block text-[12px] font-medium text-neutral-400"
            >
              Amount
            </label>
            <div
              className={`mt-1.5 rounded-2xl border bg-ink-900 px-3.5 py-3 transition focus-within:border-accent/60 ${
                errors.amount ? "border-[#ff9a9a]/60" : "border-white/[0.07]"
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  id="send-amount"
                  value={amount}
                  onChange={handleAmount}
                  inputMode="decimal"
                  enterKeyHint="done"
                  placeholder="0.00"
                  aria-invalid={Boolean(errors.amount)}
                  className="min-w-0 flex-1 bg-transparent text-[26px] font-semibold tracking-[-0.02em] text-white outline-none placeholder:text-neutral-600"
                />
                <span className="shrink-0 text-[13px] font-semibold text-neutral-500">
                  SOL
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] text-neutral-500">
                ≈ {formatUsd(usdValue)}
              </p>
            </div>
            <FieldError>{errors.amount}</FieldError>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {PERCENTS.map((percent) => (
                <button
                  key={percent}
                  type="button"
                  onClick={() => applyPercent(percent)}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.03] py-1.5 text-[11px] font-semibold text-neutral-400 transition active:scale-[0.97] active:bg-white/[0.07]"
                >
                  {percent === 100 ? "Max" : `${percent}%`}
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11.5px] text-neutral-500">
              <span>Available</span>
              <span className="font-semibold text-neutral-300">
                {formatSol(balance)} SOL
              </span>
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-accent py-3 text-[14px] font-semibold text-white transition active:scale-[0.98]"
            >
              Review transfer
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-neutral-600">
              Demo only. No real transfer is made and no funds move.
            </p>
          </form>
        )}

        {step === "review" && (
          <div className="mt-4">
            <div className="rounded-2xl border border-white/[0.07] bg-ink-900 px-3.5 py-2 divide-y divide-white/[0.05]">
              <ReviewRow
                label="To"
                value={shortenAddress(trimmedAddress, 6, 6)}
                hint="Solana"
              />
              <ReviewRow
                label="Amount"
                value={`${formatSol(parsed)} SOL`}
                hint={formatUsd(usdValue)}
              />
              <ReviewRow label="Network fee" value="0.000005 SOL" hint="≈ $0.00" />
              <ReviewRow
                label="Total"
                value={`${formatSol(spent)} SOL`}
                hint={formatUsd(spent * SOL_USD_RATE)}
              />
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5">
              <p className="break-all font-mono text-[11px] leading-relaxed text-neutral-500">
                {trimmedAddress}
              </p>
            </div>

            <button
              type="button"
              onClick={confirm}
              className="mt-5 w-full rounded-xl bg-accent py-3 text-[14px] font-semibold text-white transition active:scale-[0.98]"
            >
              Confirm and send
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-neutral-600">
              Demo only. No real transfer is made and no funds move.
            </p>
          </div>
        )}

        {step === "sending" && (
          <div className="flex flex-col items-center py-10">
            <Loader2 size={30} strokeWidth={2} className="animate-spin text-accent" />
            <p className="mt-4 text-[13.5px] font-semibold text-white">
              Sending {formatSol(parsed)} SOL
            </p>
            <p className="mt-1 font-mono text-[11.5px] text-neutral-500">
              to {shortenAddress(trimmedAddress, 6, 6)}
            </p>
            <p className="mt-4 text-[11px] text-neutral-600">
              Waiting for confirmation…
            </p>
          </div>
        )}

        {step === "sent" && (
          <div className="mt-2">
            <div className="flex flex-col items-center py-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#16351f]">
                <Check size={28} strokeWidth={2.6} className="text-[#5be08a]" />
              </span>
              <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-white">
                −{formatSol(parsed)} SOL
              </p>
              <p className="mt-0.5 text-[12.5px] text-neutral-500">
                {formatUsd(usdValue)} · Solana
              </p>
              <p className="mt-2 text-[12px] text-neutral-400">
                Sent to{" "}
                <span className="font-mono text-neutral-200">
                  {shortenAddress(trimmedAddress, 6, 6)}
                </span>
              </p>
            </div>

            <div className="mt-2 rounded-2xl border border-white/[0.07] bg-ink-900 px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                Transaction signature
              </p>
              <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-neutral-300">
                {signature}
              </p>
              <button
                type="button"
                onClick={copySignature}
                className="mt-2.5 flex items-center gap-1.5 text-[11.5px] font-semibold text-accent-soft transition active:opacity-70"
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2.4} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={2.2} /> Copy signature
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-neutral-600">
              Demo receipt. This signature is not real.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full rounded-xl bg-white py-3 text-[14px] font-semibold text-black transition active:scale-[0.98] active:bg-neutral-200"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
