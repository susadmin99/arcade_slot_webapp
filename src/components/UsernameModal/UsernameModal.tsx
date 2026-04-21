import { useState } from "react";
import { STARTER_MONEY } from "../../constants/game";
import * as styles from "./UsernameModal.styles";

interface UsernameModalProps {
  onRegister: (name: string) => void;
}

export function UsernameModal({ onRegister }: UsernameModalProps) {
  const [value, setValue] = useState("");

  const submit = () => {
    const name = value.trim();
    if (name) onRegister(name);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.glow} />
        <div style={styles.icon}>🎰</div>
        <h1 style={styles.title}>Lucky Reels</h1>
        <p style={styles.sub}>Enter your name to claim {STARTER_MONEY} starter coins</p>
        <input
          style={styles.input}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === "Enter" && submit()}
          placeholder="Your lucky name…"
          maxLength={20}
          autoFocus
        />
        <button style={styles.btn} onClick={submit}>
          Enter Casino
        </button>
      </div>
    </div>
  );
}
