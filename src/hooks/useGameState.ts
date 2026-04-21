import { useState, useRef, useCallback, useEffect } from "react";
import { SYMBOLS, REEL_COUNT, STARTER_MONEY, BONUS_AMOUNT, BONUS_SECS } from "../constants/game";
import { randomSymbol, calcWin } from "../utils/game";
import { saveCookie, loadCookie } from "../utils/cookie";
import { useSounds } from "./useSounds";
import type { SlotSymbol } from "../types";

export interface GameStateReturn {
  username:   string | null;
  money:      number;
  bonusCd:    number;
  bonusReady: boolean;
  totalWon:   number;
  totalSpins: number;
  targets:    SlotSymbol[];
  spinning:   boolean[];
  isRunning:  boolean;
  bet:        number;
  message:    string;
  winAmount:  number | null;
  spin:           () => void;
  claimBonus:     () => void;
  setBet:         (b: number) => void;
  register:       (name: string) => void;
  handleReelDone: (index: number) => void;
}

export function useGameState(): GameStateReturn {
  const { playSpinStart, playReelStop, playSpinLoop, playWin, playJackpot, playLose, playCoinClaim } = useSounds();
  const stopSpinLoopRef = useRef<(() => void) | null>(null);

  const [username,   setUsername]   = useState<string | null>(null);
  const [money,      setMoney]      = useState(STARTER_MONEY);
  const [bonusCd,    setBonusCd]    = useState(BONUS_SECS);
  const [bonusReady, setBonusReady] = useState(false);
  const [totalWon,   setTotalWon]   = useState(0);
  const [totalSpins, setTotalSpins] = useState(0);

  const [targets,   setTargets]   = useState<SlotSymbol[]>([SYMBOLS[0], SYMBOLS[0], SYMBOLS[0]]);
  const [spinning,  setSpinning]  = useState([false, false, false]);
  const [isRunning, setIsRunning] = useState(false);
  const [bet,       setBet]       = useState(10);
  const [message,   setMessage]   = useState("Pull the lever to spin!");
  const [winAmount, setWinAmount] = useState<number | null>(null);

  const moneyRef    = useRef(money);
  const wonRef      = useRef(totalWon);
  const spinsRef    = useRef(totalSpins);
  const bonusCdRef  = useRef(bonusCd);
  const usernameRef = useRef(username);
  const betRef      = useRef(bet);
  const doneCount   = useRef(0);
  const resultRef   = useRef<SlotSymbol[]>([]);

  moneyRef.current    = money;
  wonRef.current      = totalWon;
  spinsRef.current    = totalSpins;
  bonusCdRef.current  = bonusCd;
  usernameRef.current = username;
  betRef.current      = bet;

  useEffect(() => {
    const d = loadCookie();
    if (!d) return;
    if (typeof d.username   === "string") setUsername(d.username);
    if (typeof d.money      === "number") setMoney(d.money);
    if (typeof d.bonusCd    === "number") setBonusCd(d.bonusCd);
    if (typeof d.totalWon   === "number") setTotalWon(d.totalWon);
    if (typeof d.totalSpins === "number") setTotalSpins(d.totalSpins);
  }, []);

  useEffect(() => {
    if (!username) return;
    const id = setInterval(() => {
      setBonusCd(prev => {
        if (prev <= 1) { setBonusReady(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [username]);

  const persist = useCallback((overrides: Record<string, unknown> = {}) => {
    saveCookie({
      username:   usernameRef.current,
      money:      moneyRef.current,
      bonusCd:    bonusCdRef.current,
      totalWon:   wonRef.current,
      totalSpins: spinsRef.current,
      ...overrides,
    });
  }, []);

  const register = useCallback((name: string) => {
    setUsername(name);
    saveCookie({ username: name, money: STARTER_MONEY, bonusCd: BONUS_SECS, totalWon: 0, totalSpins: 0 });
  }, []);

  const handleReelDone = useCallback((i: number) => {
    setSpinning(prev => { const n = [...prev]; n[i] = false; return n; });
    playReelStop(i);
    doneCount.current += 1;

    if (doneCount.current === REEL_COUNT) {
      stopSpinLoopRef.current?.();
      stopSpinLoopRef.current = null;
      setIsRunning(false);

      const { amount, msg } = calcWin(resultRef.current, betRef.current);
      const nm = moneyRef.current + amount;
      const nw = wonRef.current + amount;
      setMessage(msg);
      setWinAmount(amount);
      setMoney(nm);
      setTotalWon(nw);
      persist({ money: nm, totalWon: nw, totalSpins: spinsRef.current });

      if (amount > 0) {
        const isJackpot =
          resultRef.current[0].label === resultRef.current[1].label &&
          resultRef.current[1].label === resultRef.current[2].label;
        if (isJackpot) playJackpot();
        else           playWin();
      } else {
        playLose();
      }
    }
  }, [playReelStop, playWin, playJackpot, playLose, persist]);

  const spin = useCallback(() => {
    if (isRunning) return;
    if (money < bet) { setMessage("Not enough coins!"); return; }

    playSpinStart();

    const result = Array.from({ length: REEL_COUNT }, randomSymbol);
    resultRef.current = result;
    doneCount.current = 0;

    const nm = money - bet;
    const ns = totalSpins + 1;
    setMoney(nm);
    setTotalSpins(ns);
    spinsRef.current = ns;
    setMessage("Spinning…");
    setWinAmount(null);
    setIsRunning(true);
    setTargets(result);

    setTimeout(() => {
      stopSpinLoopRef.current = playSpinLoop();
    }, 80);

    [0, 1, 2].forEach(idx => {
      setTimeout(() => {
        setSpinning(prev => { const n = [...prev]; n[idx] = true; return n; });
      }, idx * 200);
    });
  }, [isRunning, money, bet, totalSpins, playSpinStart, playSpinLoop]);

  const claimBonus = useCallback(() => {
    if (!bonusReady) return;
    const nm = money + BONUS_AMOUNT;
    playCoinClaim();
    setMoney(nm);
    setBonusReady(false);
    setBonusCd(BONUS_SECS);
    setMessage(`+${BONUS_AMOUNT} coins claimed! Good luck!`);
    persist({ money: nm, bonusCd: BONUS_SECS });
  }, [bonusReady, money, playCoinClaim, persist]);

  return {
    username, money, bonusCd, bonusReady, totalWon, totalSpins,
    targets, spinning, isRunning, bet, message, winAmount,
    spin, claimBonus, setBet, register, handleReelDone,
  };
}
