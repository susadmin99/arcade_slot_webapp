import type React from "react";
import { colors } from "../../styles/tokens";

export const overlay: React.CSSProperties = {
  minHeight: "100vh",
  background: colors.bg,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'Playfair Display', Georgia, serif",
};

export const modal: React.CSSProperties = {
  background: colors.card,
  border: `2px solid ${colors.border}`,
  borderRadius: 24,
  padding: "48px 40px",
  width: "90%",
  maxWidth: 400,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 20,
  position: "relative",
  overflow: "hidden",
  boxShadow: `0 0 100px rgba(201,168,76,0.12)`,
};

export const glow: React.CSSProperties = {
  position: "absolute",
  width: 340,
  height: 340,
  borderRadius: "50%",
  top: -170,
  left: "50%",
  transform: "translateX(-50%)",
  pointerEvents: "none",
  background: "radial-gradient(circle,rgba(201,168,76,0.14) 0%,transparent 70%)",
};

export const icon: React.CSSProperties = {
  fontSize: 60,
  lineHeight: 1,
};

export const title: React.CSSProperties = {
  fontSize: 34,
  color: colors.gold,
  textShadow: `0 0 28px ${colors.gold}`,
  margin: 0,
};

export const sub: React.CSSProperties = {
  fontSize: 13,
  opacity: 0.5,
  letterSpacing: 1,
  margin: 0,
  textAlign: "center",
};

export const input: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  background: "rgba(255,255,255,0.05)",
  border: `1px solid ${colors.border}`,
  borderRadius: 10,
  padding: "13px 18px",
  color: colors.goldBright,
  fontFamily: "inherit",
  fontSize: 18,
  outline: "none",
};

export const btn: React.CSSProperties = {
  width: "100%",
  padding: "15px 0",
  background: `linear-gradient(135deg,#7a5810 0%,${colors.gold} 50%,#7a5810 100%)`,
  border: "none",
  borderRadius: 12,
  color: "#0a0614",
  fontFamily: "inherit",
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: 2,
  cursor: "pointer",
};
