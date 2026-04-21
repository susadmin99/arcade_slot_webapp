import { SYMBOLS, WEIGHTS } from "../constants/game";
import type { SlotSymbol } from "../types";

/** Pick a random symbol using weighted probability. */
export function randomSymbol(): SlotSymbol {
  const total = WEIGHTS.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < SYMBOLS.length; i++) {
    r -= WEIGHTS[i];
    if (r <= 0) return SYMBOLS[i];
  }
  return SYMBOLS[0];
}

/** Calculate win amount and display message for a given spin result. */
export function calcWin(
  result: SlotSymbol[],
  bet: number
): { amount: number; msg: string } {
  const [a, b, c] = result;

  if (a.label === b.label && b.label === c.label) {
    return { amount: bet * a.value, msg: `JACKPOT! x${a.value} 🎉` };
  }
  if (a.label === b.label || b.label === c.label || a.label === c.label) {
    return { amount: Math.floor(bet * 1.5), msg: "Two of a kind! x1.5" };
  }
  return { amount: 0, msg: "No match — try again!" };
}

/** Format seconds as MM:SS. */
export function fmtTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
