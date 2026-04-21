import type React from "react";
import { colors, cardSurface } from "../../styles/tokens";

export const container: React.CSSProperties = {
  ...cardSurface,
  width: "100%",
  padding: "18px 22px",
};

export const title: React.CSSProperties = {
  textAlign: "center",
  fontSize: 11,
  letterSpacing: 4,
  opacity: 0.45,
  marginBottom: 14,
  textTransform: "uppercase",
};

export const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "8px 4px",
};

export const row: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  padding: "8px 4px",
  background: "rgba(255,255,255,0.03)",
  borderRadius: 8,
};

export const mult: React.CSSProperties = {
  fontSize: 12,
  color: colors.goldBright,
  fontWeight: 600,
};

export const note: React.CSSProperties = {
  textAlign: "center",
  fontSize: 10,
  opacity: 0.35,
  marginTop: 10,
  letterSpacing: 1,
};
