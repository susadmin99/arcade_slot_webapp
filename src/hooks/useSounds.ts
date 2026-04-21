import { useRef, useCallback } from "react";

/**
 * All sounds are synthesised with the Web Audio API — no audio files needed.
 * Call the returned functions to trigger each sound effect.
 */
export function useSounds() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = (): AudioContext => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    // Resume if suspended (browsers require a user gesture first)
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  };

  /** Coin insert / spin start click */
  const playSpinStart = useCallback(() => {
    const ctx = getCtx();
    const t   = ctx.currentTime;

    // Mechanical click
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.2));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(t);

    // Short rising tone
    const osc = ctx.createOscillator();
    const og  = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.08);
    og.gain.setValueAtTime(0.15, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(og);
    og.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  }, []);

  /** Tick sound each time a reel stops */
  const playReelStop = useCallback((reelIndex: number) => {
    const ctx  = getCtx();
    const t    = ctx.currentTime;
    const freq = 260 + reelIndex * 80; // slightly higher pitch for each reel

    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq * 1.5, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.06);
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.12);

    // Mechanical thud
    const buf  = ctx.createBuffer(1, ctx.sampleRate * 0.07, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.25, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    noise.connect(ng);
    ng.connect(ctx.destination);
    noise.start(t);
  }, []);

  /** Continuous reel spin whirr — returns a stop function */
  const playSpinLoop = useCallback((): (() => void) => {
    const ctx = getCtx();
    const t   = ctx.currentTime;

    // White noise for mechanical whirr
    const bufLen = ctx.sampleRate * 2;
    const buf    = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop   = true;

    // Band-pass to make it sound mechanical
    const bp  = ctx.createBiquadFilter();
    bp.type   = "bandpass";
    bp.frequency.value = 600;
    bp.Q.value         = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 0.15);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    src.start(t);

    return () => {
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.15);
      src.stop(now + 0.15);
    };
  }, []);

  /** Win jingle — ascending arpeggiated chime */
  const playWin = useCallback(() => {
    const ctx    = getCtx();
    const notes  = [523, 659, 784, 1047]; // C5 E5 G5 C6
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.35, ctx.currentTime);
    master.connect(ctx.destination);

    notes.forEach((freq, i) => {
      const t   = ctx.currentTime + i * 0.12;
      const osc = ctx.createOscillator();
      const g   = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(1, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(g);
      g.connect(master);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }, []);

  /** Jackpot fanfare — richer multi-layer chime */
  const playJackpot = useCallback(() => {
    const ctx    = getCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.4, ctx.currentTime);
    master.connect(ctx.destination);

    // Ascending melody
    const melody = [523, 659, 784, 880, 1047, 1319];
    melody.forEach((freq, i) => {
      const t    = ctx.currentTime + i * 0.1;
      const osc  = ctx.createOscillator();
      const g    = ctx.createGain();
      osc.type   = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.8, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
      osc.connect(g);
      g.connect(master);
      osc.start(t);
      osc.stop(t + 0.8);
    });

    // Harmony layer
    const harmony = [659, 784, 988, 1047];
    harmony.forEach((freq, i) => {
      const t   = ctx.currentTime + 0.6 + i * 0.09;
      const osc = ctx.createOscillator();
      const g   = ctx.createGain();
      osc.type  = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.5, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      osc.connect(g);
      g.connect(master);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }, []);

  /** Lose buzz */
  const playLose = useCallback(() => {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g   = ctx.createGain();
    osc.type  = "sawtooth";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + 0.3);
    g.gain.setValueAtTime(0.2, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  }, []);

  /** Coin claim pop */
  const playCoinClaim = useCallback(() => {
    const ctx   = getCtx();
    const notes = [784, 988, 1175];
    notes.forEach((freq, i) => {
      const t   = ctx.currentTime + i * 0.07;
      const osc = ctx.createOscillator();
      const g   = ctx.createGain();
      osc.type  = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }, []);

  return { playSpinStart, playReelStop, playSpinLoop, playWin, playJackpot, playLose, playCoinClaim };
}
