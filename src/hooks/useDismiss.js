import { useCallback, useEffect, useRef, useState } from "react";

const EXIT_MS = 210;

// Keeps a dialog mounted while its exit animation plays.
export default function useDismiss(onClose) {
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timerRef.current = window.setTimeout(onClose, EXIT_MS);
  }, [onClose]);

  return { closing, requestClose };
}
