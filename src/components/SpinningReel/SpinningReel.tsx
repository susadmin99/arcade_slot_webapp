import { useEffect, useRef } from "react";
import { SYMBOLS, CELL_H } from "../../constants/game";
import type { SlotSymbol } from "../../types";
import * as styles from "./SpinningReel.styles";

interface SpinningReelProps {
  targetSymbol: SlotSymbol;
  isSpinning:   boolean;
  spinDuration: number; // ms
  onDone?:      () => void;
}

export function SpinningReel({ targetSymbol, isSpinning, spinDuration, onDone }: SpinningReelProps) {
  const stripRef  = useRef<HTMLDivElement>(null);
  const animRef   = useRef<Animation | null>(null);
  const prevSpin  = useRef(false);
  const SPIN_ROWS = Math.max(24, Math.round(spinDuration / 75));

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    if (isSpinning && !prevSpin.current) {
      // Build a strip of random symbols ending with the target
      const emojis: string[] = [];
      for (let i = 0; i < SPIN_ROWS - 1; i++) {
        emojis.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].emoji);
      }
      emojis.push(targetSymbol.emoji);

      // Populate DOM cells
      el.innerHTML = "";
      emojis.forEach(emoji => {
        const cell = document.createElement("div");
        cell.style.cssText = `
          height: ${CELL_H}px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 52px;
          line-height: 1;
          flex-shrink: 0;
        `;
        cell.textContent = emoji;
        el.appendChild(cell);
      });

      // Scroll so the last symbol lands in the center (middle) row
      const endY = -((emojis.length - 2) * CELL_H);

      if (animRef.current) animRef.current.cancel();

      const anim = el.animate(
        [{ transform: "translateY(0px)" }, { transform: `translateY(${endY}px)` }],
        { duration: spinDuration, easing: "cubic-bezier(0.22,0.8,0.14,1.0)", fill: "forwards" }
      );
      animRef.current = anim;

      anim.onfinish = () => {
        el.style.transform = `translateY(${endY}px)`;
        onDone?.();
      };
    }

    prevSpin.current = isSpinning;
  }, [isSpinning, targetSymbol, spinDuration, onDone, SPIN_ROWS]);

  return (
    <div style={styles.reelWindow(isSpinning)}>
      <div style={styles.scanlines} />
      <div style={styles.fadeEdges} />
      <div style={styles.centerHighlight} />

      <div ref={stripRef} style={styles.strip}>
        {/* Static display before first spin */}
        <div style={styles.staticCell}>{targetSymbol.emoji}</div>
      </div>
    </div>
  );
}
