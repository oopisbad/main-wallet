import { useCallback, useEffect, useState } from "react";
import WalletHeader from "./components/WalletHeader.jsx";
import ActionGrid from "./components/ActionGrid.jsx";
import PerpsCard from "./components/PerpsCard.jsx";
import TokenList from "./components/TokenList.jsx";
import OpsecDialog from "./components/OpsecDialog.jsx";
import BalanceEditor from "./components/BalanceEditor.jsx";
import BottomNav from "./components/BottomNav.jsx";
import { CHANGE_PERCENT, SOL_USD_RATE } from "./lib/config.js";
import { changeFromPercent, loadSolAmount, saveSolAmount } from "./lib/format.js";

export default function App() {
  const [solAmount, setSolAmount] = useState(loadSolAmount);
  const [opsecOpen, setOpsecOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  const blocked = useCallback(() => setOpsecOpen(true), []);
  const openEditor = useCallback(() => setEditorOpen(true), []);

  const totalUsd = solAmount * SOL_USD_RATE;
  const change = changeFromPercent(totalUsd, CHANGE_PERCENT);

  const handleSave = useCallback((nextAmount) => {
    saveSolAmount(nextAmount);
    setSolAmount(nextAmount);
    setEditorOpen(false);
  }, []);

  const anyModalOpen = opsecOpen || editorOpen;

  useEffect(() => {
    if (!anyModalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [anyModalOpen]);

  return (
    <div className="min-h-dvh w-full text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[440px] p-2 sm:p-5">
        <div className="wallet-shell flex w-full flex-col">
          <WalletHeader
            balance={totalUsd}
            change={change}
            onOpenEditor={openEditor}
            onBlocked={blocked}
          />

          <ActionGrid onBlocked={blocked} />

          <PerpsCard onBlocked={blocked} />

          <TokenList
            solAmount={solAmount}
            usdValue={totalUsd}
            change={change}
            onBlocked={blocked}
          />

          <div className="min-h-6 flex-1" />

          <BottomNav onBlocked={blocked} />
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
    </div>
  );
}
