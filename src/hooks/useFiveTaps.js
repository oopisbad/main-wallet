import { useCallback, useEffect, useRef } from "react";

/**
 * Counts consecutive taps on the returned handlers.
 * - Resets after `windowMs` of inactivity.
 * - Ignores a tap when the finger moved (scroll / drag).
 * - Resets when the page scrolls.
 */
export default function useFiveTaps(onComplete, { taps = 5, windowMs = 1500 } = {}) {
  const countRef = useRef(0);
  const timerRef = useRef(null);
  const startRef = useRef(null);

  const reset = useCallback(() => {
    countRef.current = 0;
    startRef.current = null;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", reset, { passive: true });
    return () => {
      window.removeEventListener("scroll", reset);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [reset]);

  const onPointerDown = useCallback((event) => {
    startRef.current = { x: event.clientX, y: event.clientY };
  }, []);

  const onPointerUp = useCallback(
    (event) => {
      const start = startRef.current;
      startRef.current = null;
      if (start) {
        const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
        if (moved > 12) {
          reset();
          return;
        }
      }

      countRef.current += 1;

      if (timerRef.current) window.clearTimeout(timerRef.current);

      if (countRef.current >= taps) {
        reset();
        onComplete();
        return;
      }

      timerRef.current = window.setTimeout(reset, windowMs);
    },
    [onComplete, reset, taps, windowMs]
  );

  return {
    onPointerDown,
    onPointerUp,
    onPointerCancel: reset,
    onPointerLeave: reset,
  };
}
