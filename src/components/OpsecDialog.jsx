import useDismiss from "../hooks/useDismiss.js";

export default function OpsecDialog({ onClose }) {
  const { closing, requestClose } = useDismiss(onClose);

  return (
    <div className="modal-layer">
      <div className={`modal-backdrop ${closing ? "is-closing" : ""}`} />
      <div
        className={`modal-card w-[min(320px,86vw)] rounded-[22px] border border-white/[0.07] bg-[#191919] p-5 text-center shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] ${
          closing ? "is-closing" : ""
        }`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="opsec-title"
      >
        <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-[#2a2138]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path
              d="M12 3 5 6v6c0 4.2 3 7.5 7 9 4-1.5 7-4.8 7-9V6l-7-3Z"
              stroke="#b794ff"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 9v4"
              stroke="#b794ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="12" cy="16" r="1" fill="#b794ff" />
          </svg>
        </div>

        <h2
          id="opsec-title"
          className="text-[15px] font-semibold leading-snug text-white"
        >
          You are in opsec mode, cannot interact with blockchain
        </h2>

        <button
          type="button"
          onClick={requestClose}
          className="mt-5 w-full rounded-xl bg-white py-2.5 text-[14px] font-semibold text-black transition active:scale-[0.98] active:bg-neutral-200"
        >
          OK
        </button>
      </div>
    </div>
  );
}
