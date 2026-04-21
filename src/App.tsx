import { useGameState } from "./hooks/useGameState";
import { UsernameModal } from "./components/UsernameModal/UsernameModal";
import { Header }        from "./components/Header/Header";
import { SlotMachine }   from "./components/SlotMachine/SlotMachine";
import { StatsBar }      from "./components/StatsBar/StatsBar";
import { PayTable }      from "./components/PayTable/PayTable";
import { colors, fonts } from "./styles/tokens";
import type React from "react";

const S: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: colors.bg,
    fontFamily: fonts.serif,
    color: colors.gold,
    overflowX: "hidden",
    paddingBottom: 60,
  },
  orb1: {
    position: "fixed", width: 700, height: 700, borderRadius: "50%",
    top: -280, left: -200, pointerEvents: "none",
    background: "radial-gradient(circle,rgba(100,40,160,0.18) 0%,transparent 70%)",
  },
  orb2: {
    position: "fixed", width: 500, height: 500, borderRadius: "50%",
    bottom: -150, right: -150, pointerEvents: "none",
    background: "radial-gradient(circle,rgba(201,168,76,0.07) 0%,transparent 70%)",
  },
  main: {
    maxWidth: 620, margin: "0 auto",
    padding: "36px 16px",
    display: "flex", flexDirection: "column",
    alignItems: "center", gap: 28,
  },
};

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; background: #080412; }

  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes pulse {
    0%,100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.65; transform: scale(1.03); }
  }
`;

export default function App() {
  const game = useGameState();

  // Show username modal on first visit
  if (!game.username) {
    return (
      <>
        <style>{globalCSS}</style>
        <UsernameModal onRegister={game.register} />
      </>
    );
  }

  return (
    <>
      <style>{globalCSS}</style>
      <div style={S.page}>
        {/* Background orbs */}
        <div style={S.orb1} />
        <div style={S.orb2} />

        <Header username={game.username} money={game.money} />

        <main style={S.main}>
          <SlotMachine
            targets={game.targets}
            spinning={game.spinning}
            isRunning={game.isRunning}
            bet={game.bet}
            message={game.message}
            winAmount={game.winAmount}
            bonusCd={game.bonusCd}
            bonusReady={game.bonusReady}
            onSpin={game.spin}
            onBetChange={game.setBet}
            onClaimBonus={game.claimBonus}
            onReelDone={game.handleReelDone}
          />

          <StatsBar
            totalSpins={game.totalSpins}
            totalWon={game.totalWon}
            bet={game.bet}
          />

          <PayTable />
        </main>
      </div>
    </>
  );
}
