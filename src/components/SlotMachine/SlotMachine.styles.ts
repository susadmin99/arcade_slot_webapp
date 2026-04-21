import type React from "react";
import { colors } from "../../styles/tokens";

const { gold, goldBright, card, border } = colors;

export const machine: React.CSSProperties = {
  width: "100%",
  background: card,
  border: `2px solid ${border}`,
  borderRadius: 24,
  padding: "28px 24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 22,
  boxShadow: `0 0 80px rgba(201,168,76,0.07), inset 0 0 50px rgba(0,0,0,0.5)`,
  position: "relative",
};

export const marqueeWrap: React.CSSProperties = {
  width: "100%",
  overflow: "hidden",
  borderTop: `1px solid ${border}`,
  borderBottom: `1px solid ${border}`,
  padding: "5px 0",
};

export const marqueeText: React.CSSProperties = {
  display: "inline-block",
  whiteSpace: "nowrap",
  animation: "marquee 16s linear infinite",
  fontSize: 11,
  letterSpacing: 3,
  color: gold,
  opacity: 0.6,
};

export const reelFrame: React.CSSProperties = {
  background: "linear-gradient(180deg,#1c0f36,#0d0618)",
  border: `3px solid ${gold}`,
  borderRadius: 16,
  padding: "16px 20px",
  position: "relative",
  boxShadow: `0 0 40px rgba(201,168,76,0.12), inset 0 0 30px rgba(0,0,0,0.7)`,
};

export const reelsRow: React.CSSProperties = {
  display: "flex",
  gap: 14,
};

const boltBase: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  width: 14,
  height: 14,
  borderRadius: "50%",
  background: "linear-gradient(135deg,#e8c96a,#8b6914)",
  border: `1px solid ${gold}`,
  boxShadow: `0 0 6px rgba(201,168,76,0.5)`,
};
export const boltLeft:  React.CSSProperties = { ...boltBase, left: -8 };
export const boltRight: React.CSSProperties = { ...boltBase, right: -8 };

export const resultMsg = (isWin: boolean): React.CSSProperties => ({
  fontSize: 18,
  fontWeight: 600,
  letterSpacing: 1,
  minHeight: 30,
  textAlign: "center",
  display: "flex",
  alignItems: "center",
  gap: 12,
  flexWrap: "wrap",
  justifyContent: "center",
  color: isWin ? goldBright : gold,
  textShadow: isWin ? `0 0 22px ${goldBright}, 0 0 6px ${goldBright}` : "none",
  animation: isWin ? "pulse 0.45s ease 5" : "none",
});

export const winBadge: React.CSSProperties = {
  background: "rgba(255,215,0,0.15)",
  border: "1px solid rgba(255,215,0,0.4)",
  borderRadius: 20,
  padding: "2px 14px",
  fontSize: 15,
  color: goldBright,
};

export const betRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
};

export const betLabel: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: 3,
  opacity: 0.45,
};

export const betBtn: React.CSSProperties = {
  background: "transparent",
  border: `1px solid ${border}`,
  color: gold,
  borderRadius: 8,
  padding: "6px 16px",
  cursor: "pointer",
  fontSize: 14,
  fontFamily: "inherit",
  transition: "all 0.15s",
};

export const betBtnActive: React.CSSProperties = {
  background: "rgba(201,168,76,0.18)",
  border: `1px solid ${gold}`,
  color: goldBright,
  boxShadow: `0 0 10px rgba(201,168,76,0.3)`,
};

export const spinBtn = (disabled: boolean): React.CSSProperties => ({
  width: "100%",
  padding: "17px 0",
  background: `linear-gradient(135deg,#7a5810 0%,${gold} 40%,${goldBright} 60%,${gold} 80%,#7a5810 100%)`,
  border: "none",
  borderRadius: 14,
  color: "#0a0614",
  fontFamily: "inherit",
  fontSize: 22,
  fontWeight: 700,
  letterSpacing: 4,
  boxShadow: `0 4px 32px rgba(201,168,76,0.45)`,
  transition: "opacity 0.2s",
  opacity: disabled ? 0.45 : 1,
  cursor: disabled ? "not-allowed" : "pointer",
});

export const bonusWrap: React.CSSProperties = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
};

export const bonusBtn: React.CSSProperties = {
  background: "linear-gradient(135deg,#142814,#1e4a1e)",
  border: "1px solid #4caf50",
  color: "#7fff7f",
  borderRadius: 30,
  padding: "12px 32px",
  cursor: "pointer",
  fontFamily: "inherit",
  fontSize: 16,
  fontWeight: 600,
  boxShadow: "0 0 20px rgba(76,175,80,0.35)",
  animation: "pulse 1.1s ease-in-out infinite",
};

export const timerBox: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  background: "rgba(255,255,255,0.04)",
  border: `1px solid ${border}`,
  borderRadius: 30,
  padding: "10px 26px",
};

export const timerLabel: React.CSSProperties = {
  fontSize: 12,
  opacity: 0.45,
  letterSpacing: 1,
};

export const timerVal: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  color: gold,
  fontVariantNumeric: "tabular-nums",
};
