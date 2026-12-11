import { QrCode, Send, RefreshCw, DollarSign } from "lucide-react";

const ACTIONS = [
  { key: "receive", label: "Receive", icon: QrCode },
  { key: "send", label: "Send", icon: Send },
  { key: "swap", label: "Swap", icon: RefreshCw },
  { key: "buy", label: "Buy", icon: DollarSign },
];

export default function ActionGrid({ onReceive, onSend, onBlocked }) {
  const handlers = { receive: onReceive, send: onSend };

  return (
    <div className="mt-4 grid grid-cols-4 gap-2.5">
      {ACTIONS.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          onClick={handlers[key] || onBlocked}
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
