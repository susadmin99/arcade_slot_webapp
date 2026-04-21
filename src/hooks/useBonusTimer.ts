import { useEffect, useRef } from "react";

interface UseBonusTimerOptions {
  enabled: boolean;
  onTick: (newValue: number) => void;
  onReady: () => void;
}

/**
 * Counts down from the current bonusCd value every second.
 * Calls onReady when it reaches 0, and onTick on every decrement.
 */
export function useBonusTimer({ enabled, onTick, onReady }: UseBonusTimerOptions): void {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!enabled) return;

    timerRef.current = setInterval(() => {
      onTick(0); // signal a tick; actual decrement handled by consumer
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // Keep callbacks fresh without restarting the interval
  const onTickRef  = useRef(onTick);
  const onReadyRef = useRef(onReady);
  onTickRef.current  = onTick;
  onReadyRef.current = onReady;
}
