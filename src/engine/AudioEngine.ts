import type { SuperGpuEffect } from "../types";

/**
 * Procedural Web Audio Foley Synthesizer (0% copyright, 0 external audio files).
 * Routes simultaneously to speakers (live preview) AND an optional MediaStreamAudioDestinationNode
 * for crisp video+audio export!
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;
  private enabled = true;
  private lastTickTime = 0;

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.02);
    }
  }

  ensureContext(): AudioContext | null {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.55 : 0;
      this.masterGain.connect(this.ctx.destination);
      this.streamDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.streamDest);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getAudioStream(): MediaStream | null {
    this.ensureContext();
    return this.streamDest?.stream ?? null;
  }

  /** Stepper motor tick for CPU / High-End CPU / GPU drawing progress */
  playWorkTick(tier: 0 | 1 | 2): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const minGap = tier === 0 ? 0.11 : tier === 1 ? 0.07 : 0.05;
    if (now - this.lastTickTime < minGap) return;
    this.lastTickTime = now;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    if (tier === 0) {
      // Soft mechanical stepper click
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190 + Math.random() * 55, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.035);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.045);
    } else if (tier === 1) {
      // Faster dual-core hum pulse
      osc.type = "sine";
      osc.frequency.setValueAtTime(340 + Math.random() * 90, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    } else {
      // Parallel GPU crystalline pop
      const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66];
      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[Math.floor(Math.random() * notes.length)], now);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  }

  /** Bespoke Super GPU Climax SFX for all 8 moves! */
  playClimax(effect: SuperGpuEffect): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + 0.01;

    if (effect === "paintball" || effect === "supernova") {
      // Rapid-fire paintball burst + sub-bass boom!
      for (let i = 0; i < 10; i++) {
        const t = now + i * 0.028;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "square";
        o.frequency.setValueAtTime(220 + i * 75, t);
        o.frequency.exponentialRampToValueAtTime(65, t + 0.045);
        g.gain.setValueAtTime(0.15, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        o.connect(g);
        g.connect(this.masterGain);
        o.start(t);
        o.stop(t + 0.055);
      }
      this.playSubDrop(ctx, now + 0.24, 130, 38, 0.55);
    } else if (effect === "laser" || effect === "holo") {
      // Blazing sci-fi plasma laser sweep
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(1600, now);
      o.frequency.exponentialRampToValueAtTime(260, now + 0.42);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      o.connect(g);
      g.connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.5);
      this.playChordSparkle(ctx, now + 0.34);
    } else if (effect === "stamp") {
      // Heavy metallic Titan Stamp slam
      this.playSubDrop(ctx, now, 150, 32, 0.65);
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(110, now);
      o.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      o.connect(g);
      g.connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.25);
    } else if (effect === "vortex") {
      // Rising quantum swirl -> crisp snap!
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(180, now);
      o.frequency.exponentialRampToValueAtTime(1400, now + 0.36);
      g.gain.setValueAtTime(0.05, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.34);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
      o.connect(g);
      g.connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.5);
      this.playSubDrop(ctx, now + 0.36, 120, 42, 0.45);
    } else {
      // Matrix / CUDA Core wave crystalline cascade
      const freqs = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
      freqs.forEach((f, idx) => {
        const t = now + idx * 0.042;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.16, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g);
        g.connect(this.masterGain!);
        o.start(t);
        o.stop(t + 0.24);
      });
    }
  }

  playReplayWhoosh(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + 0.01;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(520, now);
    o.frequency.exponentialRampToValueAtTime(190, now + 0.28);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(now);
    o.stop(now + 0.35);
  }

  private playSubDrop(ctx: AudioContext, start: number, f0: number, f1: number, dur: number): void {
    if (!this.masterGain) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f0, start);
    o.frequency.exponentialRampToValueAtTime(f1, start + dur);
    g.gain.setValueAtTime(0.36, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(start);
    o.stop(start + dur + 0.03);
  }

  private playChordSparkle(ctx: AudioContext, start: number): void {
    if (!this.masterGain) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, start + idx * 0.03);
      g.gain.setValueAtTime(0.12, start + idx * 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, start + idx * 0.03 + 0.35);
      o.connect(g);
      g.connect(this.masterGain!);
      o.start(start + idx * 0.03);
      o.stop(start + idx * 0.03 + 0.38);
    });
  }
}
