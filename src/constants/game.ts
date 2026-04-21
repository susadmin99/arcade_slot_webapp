import type { SlotSymbol } from "../types";

export const SYMBOLS: SlotSymbol[] = [
  { emoji: "🍒", label: "Cherry",     value: 2  },
  { emoji: "🍋", label: "Lemon",      value: 3  },
  { emoji: "🍊", label: "Orange",     value: 4  },
  { emoji: "🍇", label: "Grapes",     value: 5  },
  { emoji: "🍉", label: "Watermelon", value: 7  },
  { emoji: "🔔", label: "Bell",       value: 10 },
  { emoji: "⭐", label: "Star",       value: 15 },
  { emoji: "7️⃣", label: "Seven",      value: 30 },
];

export const WEIGHTS        = [28, 22, 18, 12, 8, 6, 4, 2];
export const REEL_COUNT     = 3;
export const STARTER_MONEY  = 997;
export const BONUS_AMOUNT   = 137;
export const BONUS_SECS     = 17 * 60;
export const COOKIE_NAME    = "luckyReelsData";
export const CELL_H         = 100; // px height per reel cell
export const VISIBLE_ROWS   = 3;   // number of visible rows in reel window
export const BET_OPTIONS    = [10, 25, 50, 100];
export const SPIN_DURATIONS = [1900, 2500, 3100]; // ms per reel, staggered
