import * as styles from "./Header.styles";

interface HeaderProps {
  username: string;
  money:    number;
}

export function Header({ username, money }: HeaderProps) {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>🎰 Lucky Reels</div>
      <div style={styles.right}>
        <span style={styles.playerTag}>👤 {username}</span>
        <div style={styles.wallet}>
          <span>🪙</span>
          <span style={styles.walletAmt}>{money.toLocaleString()}</span>
        </div>
      </div>
    </header>
  );
}
