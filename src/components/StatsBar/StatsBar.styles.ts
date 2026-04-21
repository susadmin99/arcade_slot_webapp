import type React from "react";
import { colors, cardSurface } from "../../styles/tokens";

export const row: React.CSSProperties = {
  display: "flex",
  gap: 14,
  width: "100%",
};

export const card: React.CSSProperties = {
  ...cardSurface,
  flex: 1,
  padding: "14px 10px",
  textAlign: "center",
};

export const value: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: colors.goldBright,
};

export const label: React.CSSProperties = {
  fontSize: 10,
  opacity: 0.45,
  marginTop: 4,
  letterSpacing: 1.5,
  textTransform: "uppercase",
};
