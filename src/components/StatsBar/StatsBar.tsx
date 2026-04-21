import * as styles from "./StatsBar.styles";

interface StatsBarProps {
  totalSpins: number;
  totalWon:   number;
  bet:        number;
}

export function StatsBar({ totalSpins, totalWon, bet }: StatsBarProps) {
  const winRate = totalSpins
    ? `${Math.round((totalWon / (totalSpins * bet)) * 100)}%`
    : "—";

  const stats = [
    { label: "Spins",     value: totalSpins },
    { label: "Total Won", value: `🪙 ${totalWon.toLocaleString()}` },
    { label: "Win Rate",  value: winRate },
  ];

  return (
    <div style={styles.row}>
      {stats.map(s => (
        <div key={s.label} style={styles.card}>
          <div style={styles.value}>{s.value}</div>
          <div style={styles.label}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
