import type React from "react";

export const colors = {
  gold:       "#c9a84c",
  goldBright: "#ffd700",
  bg:         "#080412",
  card:       "#0f0820",
  border:     "rgba(201,168,76,0.3)",
} as const;

export const fonts = {
  serif: "'Playfair Display', Georgia, serif",
} as const;

/** Shared border style built from tokens */
export const goldBorder = `1px solid ${colors.border}`;

/** Reusable inline-style helper for a gold card surface */
export const cardSurface: React.CSSProperties = {
  background: colors.card,
  border: `1px solid ${colors.border}`,
  borderRadius: 14,
};
