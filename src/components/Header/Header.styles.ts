import type React from "react";
import { colors } from "../../styles/tokens";

export const header: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "18px 40px",
  borderBottom: `1px solid ${colors.border}`,
  background: "rgba(8,4,18,0.9)",
  backdropFilter: "blur(10px)",
  position: "sticky",
  top: 0,
  zIndex: 20,
};

export const logo: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 700,
  letterSpacing: 2,
  textShadow: `0 0 18px ${colors.gold}`,
};

export const right: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 18,
};

export const playerTag: React.CSSProperties = {
  fontSize: 13,
  opacity: 0.6,
  letterSpacing: 1,
};

export const wallet: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  background: "rgba(201,168,76,0.1)",
  border: `1px solid ${colors.border}`,
  borderRadius: 30,
  padding: "7px 18px",
};

export const walletAmt: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: colors.goldBright,
};
