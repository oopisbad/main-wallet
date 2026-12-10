import { QrCode, Send, RefreshCw, DollarSign } from "lucide-react";

const ACTIONS = [
  { label: "Receive", icon: QrCode },
  { label: "Send", icon: Send },
  { label: "Swap", icon: RefreshCw },
  { label: "Buy", icon: DollarSign },
];

export default function ActionGrid({ onBlocked }) {
  return (
    <div className="mt-4 grid grid-cols-4 gap-2.5">
      {ACTIONS.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          onClick={onBlocked}
          className="action-btn"
        >
          <Icon size={19} strokeWidth={2} className="text-accent" />
          <span className="text-[10.5px] font-medium text-neutral-400">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
