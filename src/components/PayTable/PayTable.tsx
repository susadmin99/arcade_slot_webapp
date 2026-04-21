import { SYMBOLS } from "../../constants/game";
import * as styles from "./PayTable.styles";

export function PayTable() {
  return (
    <div style={styles.container}>
      <div style={styles.title}>PAY TABLE</div>
      <div style={styles.grid}>
        {[...SYMBOLS].reverse().map(s => (
          <div key={s.label} style={styles.row}>
            <span style={{ fontSize: 17 }}>{s.emoji}{s.emoji}{s.emoji}</span>
            <span style={styles.mult}>x {s.value}</span>
          </div>
        ))}
      </div>
      <div style={styles.note}>Two of a kind pays x 1.5</div>
    </div>
  );
}
