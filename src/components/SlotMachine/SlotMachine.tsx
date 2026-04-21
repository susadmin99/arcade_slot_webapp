import { SpinningReel } from "../SpinningReel/SpinningReel";
import { SYMBOLS, BET_OPTIONS, SPIN_DURATIONS, BONUS_AMOUNT } from "../../constants/game";
import { fmtTime } from "../../utils/game";
import type { SlotSymbol } from "../../types";
import * as S from "./SlotMachine.styles";

interface SlotMachineProps {
  targets:    SlotSymbol[];
  spinning:   boolean[];
  isRunning:  boolean;
  bet:        number;
  message:    string;
  winAmount:  number | null;
  bonusCd:    number;
  bonusReady: boolean;
  onSpin:         () => void;
  onBetChange:    (b: number) => void;
  onClaimBonus:   () => void;
  onReelDone:     (i: number) => void;
}

export function SlotMachine({
  targets, spinning, isRunning, bet, message, winAmount,
  bonusCd, bonusReady,
  onSpin, onBetChange, onClaimBonus, onReelDone,
}: SlotMachineProps) {
  const isWin     = winAmount !== null && winAmount > 0;
  const spinDisabled = isRunning;

  return (
    <div style={S.machine}>

      {/* Scrolling marquee */}
      <div style={S.marqueeWrap}>
        <span style={S.marqueeText}>
          ★ LUCKY REELS ★ WIN BIG ★ FRUITS OF FORTUNE ★ LUCKY REELS ★ WIN BIG ★ FRUITS OF FORTUNE ★&nbsp;
        </span>
      </div>

      {/* Reel frame */}
      <div style={S.reelFrame}>
        <div style={S.boltLeft} />
        <div style={S.boltRight} />
        <div style={S.reelsRow}>
          {([0, 1, 2] as const).map(i => (
            <SpinningReel
              key={i}
              targetSymbol={targets[i]}
              isSpinning={spinning[i]}
              spinDuration={SPIN_DURATIONS[i]}
              onDone={() => onReelDone(i)}
            />
          ))}
        </div>
      </div>

      {/* Result message */}
      <div style={S.resultMsg(isWin)}>
        {message}
        {isWin && <span style={S.winBadge}>+{winAmount} 🪙</span>}
      </div>

      {/* Bet selector */}
      <div style={S.betRow}>
        <span style={S.betLabel}>BET</span>
        {BET_OPTIONS.map(b => (
          <button
            key={b}
            style={{ ...S.betBtn, ...(bet === b ? S.betBtnActive : {}) }}
            onClick={() => onBetChange(b)}
          >
            {b}
          </button>
        ))}
      </div>

      {/* Spin button */}
      <button
        style={S.spinBtn(spinDisabled)}
        onClick={onSpin}
        disabled={spinDisabled}
      >
        {isRunning ? "SPINNING…" : "🎰  S P I N"}
      </button>

      {/* Bonus / countdown */}
      <div style={S.bonusWrap}>
        {bonusReady ? (
          <button style={S.bonusBtn} onClick={onClaimBonus}>
            🎁 Claim {BONUS_AMOUNT} Free Coins!
          </button>
        ) : (
          <div style={S.timerBox}>
            <span style={S.timerLabel}>Next bonus in</span>
            <span style={S.timerVal}>{fmtTime(bonusCd)}</span>
          </div>
        )}
      </div>

      {/* Paytable hint (compact) */}
      <div style={{ fontSize: 10, opacity: 0.3, letterSpacing: 1 }}>
        {SYMBOLS.map(s => `${s.emoji}×3 = ×${s.value}`).join("  |  ")}
      </div>
    </div>
  );
}
