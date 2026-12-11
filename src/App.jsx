import { useCallback, useEffect, useState } from "react";
import WalletHeader from "./components/WalletHeader.jsx";
import ActionGrid from "./components/ActionGrid.jsx";
import PerpsCard from "./components/PerpsCard.jsx";
import TokenList from "./components/TokenList.jsx";
import OpsecDialog from "./components/OpsecDialog.jsx";
import BalanceEditor from "./components/BalanceEditor.jsx";
import ReceiveDialog from "./components/ReceiveDialog.jsx";
import SendDialog from "./components/SendDialog.jsx";
import LockScreen from "./components/LockScreen.jsx";
import BottomNav from "./components/BottomNav.jsx";
import {
  CHANGE_PERCENT,
  SOL_USD_RATE,
  TRANSFER_FEE_SOL,
} from "./lib/config.js";
import { changeFromPercent, loadSolAmount, saveSolAmount } from "./lib/format.js";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [solAmount, setSolAmount] = useState(loadSolAmount);
  const [opsecOpen, setOpsecOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [receiveOpen, setReceiveOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);

  const blocked = useCallback(() => setOpsecOpen(true), []);
  const openEditor = useCallback(() => setEditorOpen(true), []);
  const openReceive = useCallback(() => setReceiveOpen(true), []);
  const openSend = useCallback(() => setSendOpen(true), []);

  const totalUsd = solAmount * SOL_USD_RATE;
  const change = changeFromPercent(totalUsd, CHANGE_PERCENT);

  const handleSave = useCallback((nextAmount) => {
    saveSolAmount(nextAmount);
    setSolAmount(nextAmount);
    setEditorOpen(false);
  }, []);

  // The demo send lowers the local balance and keeps it after a reload.
  const handleSend = useCallback(
    (amount) => {
      const next = Math.max(
        0,
        Number((solAmount - amount - TRANSFER_FEE_SOL).toFixed(9))
      );
      saveSolAmount(next);
      setSolAmount(next);
    },
    [solAmount]
  );

  const anyModalOpen = opsecOpen || editorOpen || receiveOpen || sendOpen;

  const unlock = useCallback(() => setUnlocked(true), []);

  useEffect(() => {
    if (!anyModalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [anyModalOpen]);

  if (!unlocked) {
    return (
      <div className="relative h-dvh w-full overflow-hidden text-white">
        <div className="app-backdrop" aria-hidden="true" />
        <div className="relative z-10 flex h-full w-full items-center justify-center p-4">
          <LockScreen onUnlock={unlock} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden text-white">
      <div className="app-backdrop" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[440px] p-2 sm:p-5">
        <div className="wallet-shell screen-enter flex h-full w-full flex-col justify-between overflow-hidden">
          <div className="rise" style={{ "--rise-index": 0 }}>
            <WalletHeader
              balance={totalUsd}
              change={change}
              onOpenEditor={openEditor}
              onBlocked={blocked}
            />
          </div>

          <div className="rise" style={{ "--rise-index": 1 }}>
            <ActionGrid onReceive={openReceive} onSend={openSend} onBlocked={blocked} />
          </div>

          <div className="rise" style={{ "--rise-index": 2 }}>
            <PerpsCard onBlocked={blocked} />
          </div>

          <div className="rise" style={{ "--rise-index": 3 }}>
            <TokenList
              solAmount={solAmount}
              usdValue={totalUsd}
              change={change}
              onBlocked={blocked}
            />
          </div>

          <div className="rise" style={{ "--rise-index": 4 }}>
            <BottomNav onBlocked={blocked} />
          </div>
        </div>
      </div>

      {opsecOpen && <OpsecDialog onClose={() => setOpsecOpen(false)} />}
      {editorOpen && (
        <BalanceEditor
          initialAmount={solAmount}
          onSave={handleSave}
          onCancel={() => setEditorOpen(false)}
        />
      )}
      {receiveOpen && <ReceiveDialog onClose={() => setReceiveOpen(false)} />}
      {sendOpen && (
        <SendDialog
          balance={solAmount}
          onSend={handleSend}
          onClose={() => setSendOpen(false)}
        />
      )}
    </div>
  );
}
