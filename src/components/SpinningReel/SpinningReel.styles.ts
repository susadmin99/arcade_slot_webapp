import type React from "react";
import { CELL_H, VISIBLE_ROWS } from "../../constants/game";
import { colors } from "../../styles/tokens";

export const reelWindow = (isSpinning: boolean): React.CSSProperties => ({
  width: 110,
  height: CELL_H * VISIBLE_ROWS,
  background: "linear-gradient(180deg,#140b26,#0d0618)",
  border: `2.5px solid ${colors.gold}`,
  borderRadius: 14,
  overflow: "hidden",
  position: "relative",
  flexShrink: 0,
  boxShadow: isSpinning
    ? `0 0 36px rgba(201,168,76,0.75), inset 0 0 20px rgba(0,0,0,0.6)`
    : `0 0 14px rgba(201,168,76,0.2), inset 0 0 20px rgba(0,0,0,0.6)`,
  transition: "box-shadow 0.3s",
});

export const scanlines: React.CSSProperties = {
  position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
  background:
    "repeating-linear-gradient(0deg,transparent,transparent 16px,rgba(0,0,0,0.07) 16px,rgba(0,0,0,0.07) 17px)",
};

export const fadeEdges: React.CSSProperties = {
  position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none",
  background:
    "linear-gradient(180deg,rgba(13,6,24,0.88) 0%,transparent 25%,transparent 75%,rgba(13,6,24,0.88) 100%)",
};

export const centerHighlight: React.CSSProperties = {
  position: "absolute", left: 0, right: 0, zIndex: 4, pointerEvents: "none",
  top: CELL_H,
  height: CELL_H,
  borderTop: "1.5px solid rgba(201,168,76,0.5)",
  borderBottom: "1.5px solid rgba(201,168,76,0.5)",
  background: "rgba(201,168,76,0.05)",
};

export const strip: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  willChange: "transform",
};

export const staticCell: React.CSSProperties = {
  height: CELL_H * VISIBLE_ROWS,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 52,
};
