import { Home, ArrowLeftRight, Activity, Settings } from "lucide-react";

const ITEMS = [
  { label: "Wallet", icon: Home, active: true },
  { label: "Swap", icon: ArrowLeftRight, active: false },
  { label: "Activity", icon: Activity, active: false },
  { label: "Settings", icon: Settings, active: false },
];

export default function BottomNav({ onBlocked }) {
  return (
    <nav className="mt-6 border-t border-white/[0.05] pt-2">
      <ul className="grid grid-cols-4">
        {ITEMS.map(({ label, icon: Icon, active }) => (
          <li key={label}>
            <button
              type="button"
              onClick={onBlocked}
              className={`flex w-full flex-col items-center gap-1 rounded-xl py-1.5 transition active:bg-white/5 ${
                active ? "text-white" : "text-neutral-500"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={active ? 2.2 : 1.9} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
