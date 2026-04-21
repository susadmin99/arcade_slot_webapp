export type SlotSymbol = {
  emoji: string;
  label: string;
  value: number;
};

export type GameState = {
  username: string | null;
  money: number;
  bonusCd: number;
  totalWon: number;
  totalSpins: number;
};
