import { useCallback, useEffect, useState } from "react";
import { Delete, Lock } from "lucide-react";

const PASSCODE = "4321";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function LockScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const addDigit = useCallback((digit) => {
    setError(false);
    setPin((current) => (current.length >= 4 ? current : current + digit));
  }, []);

  const removeDigit = useCallback(() => {
    setError(false);
    setPin((current) => current.slice(0, -1));
  }, []);

  useEffect(() => {
    if (pin.length !== 4) return;
    if (pin === PASSCODE) {
      setLeaving(true);
      const timer = window.setTimeout(onUnlock, 260);
      return () => window.clearTimeout(timer);
    }
    setError(true);
    const timer = window.setTimeout(() => setPin(""), 600);
    return () => window.clearTimeout(timer);
  }, [pin, onUnlock]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (/^\d$/.test(event.key)) addDigit(event.key);
      else if (event.key === "Backspace") removeDigit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [addDigit, removeDigit]);

  return (
    <div
      className={`w-full max-w-[340px] ${leaving ? "screen-exit" : "screen-enter"}`}
    >
      <div className="wallet-shell flex flex-col items-center px-6 pb-7 pt-9 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
          <Lock size={24} strokeWidth={1.8} />
        </div>

        <h1 className="mt-4 text-[19px] font-semibold tracking-[-0.01em] text-white">
          Sn3ak3y Wallet
        </h1>
        <p className="mt-1 text-[12.5px] text-neutral-500">
          Enter your passcode to open your wallet.
        </p>

        <div
          className={`mt-6 flex items-center gap-3 ${error ? "pin-shake" : ""}`}
          role="status"
          aria-live="polite"
        >
          {[0, 1, 2, 3].map((index) => {
            const filled = error || index < pin.length;
            return (
              <span
                key={index}
                className={`pin-dot h-3 w-3 rounded-full border ${
                  error
                    ? "border-[#ff8f8f] bg-[#ff8f8f]"
                    : filled
                      ? "border-white bg-white"
                      : "border-white/25 bg-transparent"
                } ${filled ? "is-filled" : ""}`}
              />
            );
          })}
        </div>

        <p
          className={`mt-3 h-4 text-[11.5px] font-medium text-[#ff9a9a] ${
            error ? "pop-in" : ""
          }`}
          key={error ? "error" : "idle"}
          aria-live="polite"
        >
          {error ? "Wrong code. Try again." : ""}
        </p>

        <div className="mt-2 grid w-full grid-cols-3 gap-2.5">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => addDigit(key)}
              aria-label={key}
              className="rounded-xl border border-white/[0.05] bg-white/[0.035] py-3 text-[18px] font-medium text-white transition duration-150 ease-out hover:bg-white/[0.07] active:scale-[0.94] active:bg-white/[0.09]"
            >
              {key}
            </button>
          ))}

          <span aria-hidden="true" />

          <button
            type="button"
            onClick={() => addDigit("0")}
            aria-label="0"
            className="rounded-xl border border-white/[0.05] bg-white/[0.035] py-3 text-[18px] font-medium text-white transition duration-150 ease-out hover:bg-white/[0.07] active:scale-[0.94] active:bg-white/[0.09]"
          >
            0
          </button>

          <button
            type="button"
            onClick={removeDigit}
            aria-label="Delete"
            className="grid place-items-center rounded-xl border border-white/[0.05] bg-white/[0.035] py-3 text-neutral-300 transition duration-150 ease-out hover:bg-white/[0.07] active:scale-[0.94] active:bg-white/[0.09]"
          >
            <Delete size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  );
}
