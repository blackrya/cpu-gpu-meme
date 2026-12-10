import { getCardIconImage } from "../data/cardIcons";
import type { DrawingTool, LayoutMode, PacingPreset, ProcessedTiers, RaceMode, StageTheme, StudioConfig, TimelinePhase } from "../types";

export interface PanelRect {
  tierIdx: 0 | 1 | 2 | 3;
  x: number;
  y: number;
  w: number;
  h: number;
  artX: number;
  artY: number;
  artSize: number;
}

interface ThemePalette {
  bg: string;
  bgSubtle: string;
  panelBg: string;
  panelBorder: string;
  titleColor: string;
  subColor: string;
  labelColor: string;
  gantryRail: string;
  gantryHead: string;
  accent: string;
  gridColor: string;
}

const THEMES: Record<StageTheme, ThemePalette> = {
  cream: {
    bg: "#F5F0E6",
    bgSubtle: "#EBE4D5",
    panelBg: "#FAF7F0",
    panelBorder: "#D8CFC0",
    titleColor: "#1E1B2E",
    subColor: "#6B6476",
    labelColor: "#262235",
    gantryRail: "#525866",
    gantryHead: "#1E293B",
    accent: "#F59E0B",
    gridColor: "rgba(120, 110, 95, 0.08)"
  },
  white: {
    bg: "#F8FAFC",
    bgSubtle: "#F1F5F9",
    panelBg: "#FFFFFF",
    panelBorder: "#CBD5E1",
    titleColor: "#0F172A",
    subColor: "#64748B",
    labelColor: "#1E293B",
    gantryRail: "#64748B",
    gantryHead: "#0F172A",
    accent: "#2563EB",
    gridColor: "rgba(15, 23, 42, 0.05)"
  },
  cyber: {
    bg: "#090C16",
    bgSubtle: "#0F1526",
    panelBg: "#12182B",
    panelBorder: "#263354",
    titleColor: "#F8FAFC",
    subColor: "#94A3B8",
    labelColor: "#E2E8F0",
    gantryRail: "#38BDF8",
    gantryHead: "#FACC15",
    accent: "#38BDF8",
    gridColor: "rgba(56, 189, 248, 0.09)"
  },
  blueprint: {
    bg: "#0B2545",
    bgSubtle: "#10325C",
    panelBg: "#133B6E",
    panelBorder: "rgba(186, 230, 253, 0.42)",
    titleColor: "#F0F9FF",
    subColor: "#BAE6FD",
    labelColor: "#E0F2FE",
    gantryRail: "#7DD3FC",
    gantryHead: "#FDE047",
    accent: "#38BDF8",
    gridColor: "rgba(186, 230, 253, 0.14)"
  }
};

export function getStageDimensions(layout: LayoutMode, quality: "720p" | "1080p"): { w: number; h: number } {
  const is1080 = quality === "1080p";
  if (layout === "strip_1x4") {
    return is1080 ? { w: 1920, h: 1080 } : { w: 1280, h: 720 };
  }
  return is1080 ? { w: 1080, h: 1920 } : { w: 720, h: 1280 };
}

export function computeTimeline(
  pacing: PacingPreset,
  slowMoReplay: boolean,
  layout: LayoutMode,
  raceMode: RaceMode = "sequential"
): TimelinePhase {
  const scale = pacing === "fast" ? 0.65 : pacing === "classic" ? 1.55 : 1.0;
  const isDuel = layout === "duel_1v1";
  const is3Tier = layout === "tier_3";
  const replayDur = slowMoReplay ? (pacing === "fast" ? 2.6 : pacing === "classic" ? 4.4 : 3.4) : 0;

  if (raceMode === "climax_only") {
    const climaxStart = 0.45;
    const climaxImpact = climaxStart + 0.36;
    const climaxEnd = climaxStart + 0.85;
    const replayStart = climaxEnd + 0.35;
    const replayEnd = replayStart + replayDur;
    const holdEnd = replayEnd + 1.8;
    return {
      totalDuration: holdEnd,
      t0Start: 0, t0End: 0.01,
      t1Start: 0, t1End: 0.01,
      t2Start: 0, t2End: 0.01,
      climaxStart, climaxImpact, climaxEnd, replayStart, replayEnd, holdEnd
    };
  }

  if (raceMode === "parallel") {
    // All 4 start at 0.35s! Super GPU blasts done in ~0.75s while CPU keeps scratching!
    const start = 0.35;
    const t0End = start + 11.5 * scale;
    const t1End = start + 6.4 * scale;
    const t2End = start + 3.2 * scale;
    const climaxStart = start + 0.1;
    const climaxImpact = climaxStart + 0.36;
    const climaxEnd = climaxStart + 0.72;
    const replayStart = t0End + 0.4;
    const replayEnd = replayStart + replayDur;
    const holdEnd = replayEnd + 2.0;
    return {
      totalDuration: holdEnd,
      t0Start: start, t0End,
      t1Start: start, t1End,
      t2Start: start, t2End,
      climaxStart, climaxImpact, climaxEnd, replayStart, replayEnd, holdEnd
    };
  }

  if (raceMode === "staggered") {
    const t0Start = 0.35;
    const t0End = t0Start + 9.2 * scale;
    const t1Start = t0Start + 1.4 * scale;
    const t1End = t1Start + 5.4 * scale;
    const t2Start = isDuel ? t0Start : t1Start + 1.8 * scale;
    const t2End = t2Start + 3.0 * scale;
    const climaxStart = t2End + 0.55 * scale;
    const climaxImpact = climaxStart + 0.36;
    const climaxEnd = climaxStart + 0.78;
    const replayStart = climaxEnd + 0.4;
    const replayEnd = replayStart + replayDur;
    const holdEnd = Math.max(t0End + 1.2, replayEnd + 2.0);
    return {
      totalDuration: holdEnd,
      t0Start, t0End, t1Start, t1End, t2Start, t2End,
      climaxStart, climaxImpact, climaxEnd, replayStart, replayEnd, holdEnd
    };
  }

  // DEFAULT: SEQUENTIAL (Classic 2M-view viral build-up: CPU -> High-End CPU -> GPU -> Super GPU!)
  const t0Start = 0.35;
  const t0End = t0Start + (isDuel ? 6.5 : 5.4) * scale;
  const t1Start = isDuel || is3Tier ? t0End : t0End + 0.3;
  const t1End = isDuel || is3Tier ? t0End : t1Start + 3.6 * scale;
  const t2Start = isDuel ? t0End : t1End + 0.3;
  const t2End = isDuel ? t0End : t2Start + 2.3 * scale;
  const climaxStart = t2End + 0.45;
  const climaxImpact = climaxStart + 0.36;
  const climaxEnd = climaxStart + 0.78;
  const replayStart = climaxEnd + 0.4;
  const replayEnd = replayStart + replayDur;
  const holdEnd = replayEnd + 2.2;

  return {
    totalDuration: holdEnd,
    t0Start, t0End, t1Start, t1End, t2Start, t2End,
    climaxStart, climaxImpact, climaxEnd, replayStart, replayEnd, holdEnd
  };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function computePanelRects(layout: LayoutMode, w: number, h: number): PanelRect[] {
  const headerH = layout === "strip_1x4" ? h * 0.17 : h * 0.135;
  const padX = w * 0.045;
  const padBot = h * 0.04;
  const gap = Math.min(w, h) * 0.025;
  const availW = w - padX * 2;
  const availH = h - headerH - padBot;

  const makeRect = (tierIdx: 0 | 1 | 2 | 3, x: number, y: number, pw: number, ph: number): PanelRect => {
    const labelH = Math.max(34, ph * 0.12);
    const timerH = Math.max(30, ph * 0.1);
    const artSpaceW = pw * 0.94;
    const artSpaceH = (ph - labelH - timerH) * 0.94;
    const artSize = Math.min(artSpaceW, artSpaceH);
    return {
      tierIdx,
      x,
      y,
      w: pw,
      h: ph,
      artX: x + (pw - artSize) * 0.5,
      artY: y + labelH + (ph - labelH - timerH - artSize) * 0.48,
      artSize
    };
  };

  if (layout === "strip_1x4") {
    const pw = (availW - gap * 3) / 4;
    const ph = availH * 0.86;
    const y = headerH + (availH - ph) * 0.35;
    return [0, 1, 2, 3].map((i) => makeRect(i as 0 | 1 | 2 | 3, padX + i * (pw + gap), y, pw, ph));
  }

  if (layout === "duel_1v1") {
    const ph = (availH - gap) / 2;
    return [
      makeRect(0, padX, headerH, availW, ph),
      makeRect(3, padX, headerH + ph + gap, availW, ph)
    ];
  }

  if (layout === "tier_3") {
    const ph = (availH - gap * 2) / 3;
    return [
      makeRect(0, padX, headerH, availW, ph),
      makeRect(2, padX, headerH + ph + gap, availW, ph),
      makeRect(3, padX, headerH + (ph + gap) * 2, availW, ph)
    ];
  }

  // classic_2x2 or benchmark_hud
  const pw = (availW - gap) / 2;
  const ph = (availH - gap) / 2;
  return [
    makeRect(0, padX, headerH, pw, ph),
    makeRect(1, padX + pw + gap, headerH, pw, ph),
    makeRect(2, padX, headerH + ph + gap, pw, ph),
    makeRect(3, padX + pw + gap, headerH + ph + gap, pw, ph)
  ];
}

export class RaceRenderer {
  private lastTierTick: [boolean, boolean, boolean] = [false, false, false];
  private climaxFired = false;
  private replayFired = false;
  private maskCanvas: HTMLCanvasElement | null = null;
  private maskCtx: CanvasRenderingContext2D | null = null;

  private ensureMaskCanvas(size: number): CanvasRenderingContext2D {
    if (!this.maskCanvas) {
      this.maskCanvas = document.createElement("canvas");
      this.maskCanvas.width = size;
      this.maskCanvas.height = size;
      this.maskCtx = this.maskCanvas.getContext("2d")!;
    } else if (this.maskCanvas.width !== size || this.maskCanvas.height !== size) {
      this.maskCanvas.width = size;
      this.maskCanvas.height = size;
    }
    return this.maskCtx!;
  }

  /**
   * Trace an ordered array of polylines onto `mCtx` up to `progress` (0..1) by exact arc-length
   * with linear interpolation on the active segment, returning the EXACT normalized nib tip!
   */
  private tracePolylinesToMask(
    mCtx: CanvasRenderingContext2D,
    size: number,
    strokes: { x: number; y: number }[][],
    progress: number,
    lineWidth: number
  ): { x: number; y: number } {
    if (!strokes.length) return { x: 0.5, y: 0.5 };
    let totalLen = 0;
    for (const st of strokes) {
      for (let i = 1; i < st.length; i++) {
        totalLen += Math.hypot(st[i].x - st[i - 1].x, st[i].y - st[i - 1].y);
      }
    }
    const targetDist = totalLen * clamp01(progress);
    let acc = 0;
    let tip = strokes[0][0];

    mCtx.save();
    mCtx.strokeStyle = "#ffffff";
    mCtx.fillStyle = "#ffffff";
    mCtx.lineWidth = lineWidth;
    mCtx.lineCap = "round";
    mCtx.lineJoin = "round";

    for (const st of strokes) {
      if (st.length < 2) continue;
      if (acc >= targetDist && progress < 0.999) break;
      mCtx.beginPath();
      mCtx.moveTo(st[0].x * size, st[0].y * size);
      tip = st[0];

      for (let i = 1; i < st.length; i++) {
        const prev = st[i - 1];
        const cur = st[i];
        const segLen = Math.hypot(cur.x - prev.x, cur.y - prev.y);
        if (acc + segLen <= targetDist || progress >= 0.999) {
          mCtx.lineTo(cur.x * size, cur.y * size);
          acc += segLen;
          tip = cur;
        } else {
          const t = segLen > 1e-6 ? (targetDist - acc) / segLen : 0;
          const nx = prev.x + (cur.x - prev.x) * t;
          const ny = prev.y + (cur.y - prev.y) * t;
          mCtx.lineTo(nx * size, ny * size);
          tip = { x: nx, y: ny };
          acc = targetDist;
          break;
        }
      }
      mCtx.stroke();
    }
    mCtx.restore();
    return tip;
  }

  resetAudioTriggers(): void {
    this.climaxFired = false;
    this.replayFired = false;
    this.lastTierTick = [false, false, false];
  }

  renderFrame(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    timeSec: number,
    config: StudioConfig,
    tiers: ProcessedTiers,
    audioCallbacks?: {
      onWorkTick?: (tier: 0 | 1 | 2) => void;
      onClimax?: () => void;
      onReplayWhoosh?: () => void;
    }
  ): TimelinePhase {
    const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
    const pal = THEMES[config.stageTheme];
    const panels = computePanelRects(config.layout, w, h);

    // Fire SFX cues when crossing phase timestamps
    if (audioCallbacks) {
      if (timeSec >= tl.t0Start && timeSec <= tl.t0End) audioCallbacks.onWorkTick?.(0);
      if (config.layout !== "duel_1v1" && config.layout !== "tier_3" && timeSec >= tl.t1Start && timeSec <= tl.t1End) {
        audioCallbacks.onWorkTick?.(1);
      }
      if (config.layout !== "duel_1v1" && timeSec >= tl.t2Start && timeSec <= tl.t2End) {
        audioCallbacks.onWorkTick?.(2);
      }
      if (!this.climaxFired && timeSec >= tl.climaxStart) {
        this.climaxFired = true;
        audioCallbacks.onClimax?.();
      }
      if (config.slowMoReplay && !this.replayFired && timeSec >= tl.replayStart) {
        this.replayFired = true;
        audioCallbacks.onReplayWhoosh?.();
      }
    }

    // Screen Shake on Titan Stamp / Supernova / Paintball impact!
    let shakeX = 0;
    let shakeY = 0;
    const isStampImpact =
      (config.effect === "stamp" || config.effect === "supernova" || config.effect === "paintball") &&
      timeSec >= tl.climaxImpact &&
      timeSec < tl.climaxImpact + 0.32;
    if (isStampImpact) {
      const mag = (1 - (timeSec - tl.climaxImpact) / 0.32) * (config.effect === "stamp" ? 16 : 8);
      shakeX = Math.sin(timeSec * 95) * mag;
      shakeY = Math.cos(timeSec * 82) * mag;
    }

    // Slow-Mo Replay Camera Zoom into Super GPU panel!
    const superPanel = panels.find((p) => p.tierIdx === 3) ?? panels[panels.length - 1];
    let camZoom = 1;
    let camCx = w * 0.5;
    let camCy = h * 0.5;
    let inReplay = false;
    let replayLocalP = 0;
    if (config.slowMoReplay && timeSec >= tl.replayStart && timeSec <= tl.replayEnd) {
      inReplay = true;
      const rDur = Math.max(0.01, tl.replayEnd - tl.replayStart);
      replayLocalP = clamp01((timeSec - tl.replayStart) / rDur);
      const zoomIn = easeInOutCubic(Math.min(1, replayLocalP / 0.16));
      const zoomOut = replayLocalP > 0.84 ? easeInOutCubic((replayLocalP - 0.84) / 0.16) : 0;
      const zAmount = zoomIn * (1 - zoomOut);
      const targetZoom = config.layout === "strip_1x4" ? 2.15 : 1.72;
      camZoom = 1 + (targetZoom - 1) * zAmount;
      camCx = w * 0.5 + (superPanel.x + superPanel.w * 0.5 - w * 0.5) * zAmount;
      camCy = h * 0.5 + (superPanel.y + superPanel.h * 0.5 - h * 0.5) * zAmount;
    }

    ctx.save();
    // 1. Background
    this.drawStageBackground(ctx, w, h, pal, config.stageTheme);

    // Apply Camera Zoom + Shake
    ctx.translate(w * 0.5 + shakeX, h * 0.5 + shakeY);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camCx, -camCy);

    // 2. Top Header Title & Subtitle
    this.drawHeader(ctx, w, h, config, pal);

    // 3. Draw Each Hardware Panel
    for (const p of panels) {
      this.drawPanelBase(ctx, p, config, pal, timeSec, tl);

      if (p.tierIdx === 0) {
        const prog = clamp01((timeSec - tl.t0Start) / Math.max(0.05, tl.t0End - tl.t0Start));
        const invertSketch = config.stageTheme === "cyber" || config.stageTheme === "blueprint";
        this.drawProgressiveTier(ctx, p, tiers.cpuSketch, tiers, prog, 1, config, pal, timeSec, invertSketch);
      } else if (p.tierIdx === 1) {
        const prog = clamp01((timeSec - tl.t1Start) / Math.max(0.05, tl.t1End - tl.t1Start));
        this.drawProgressiveTier(ctx, p, tiers.highCpuShaded, tiers, prog, 2, config, pal, timeSec, false);
      } else if (p.tierIdx === 2) {
        const prog = clamp01((timeSec - tl.t2Start) / Math.max(0.05, tl.t2End - tl.t2Start));
        this.drawGpuParallelTiles(ctx, p, tiers.gpuClay, prog, pal, timeSec);
      } else {
        // SUPER GPU Panel! During Replay, replay the climax effect in buttery 0.25x slow-motion!
        const fxP = inReplay
          ? clamp01((replayLocalP - 0.14) / 0.64)
          : clamp01((timeSec - tl.climaxStart) / Math.max(0.1, tl.climaxEnd - tl.climaxStart));
        this.drawSuperGpuPanel(ctx, p, tiers, fxP, config.effect, pal, timeSec);
      }

      if (config.layout === "benchmark_hud") {
        this.drawBenchmarkOverlay(ctx, p, timeSec, tl, pal);
      } else {
        this.drawTierSpeedTimer(ctx, p, timeSec, tl, pal);
      }
    }

    ctx.restore();

    // 4. Slow-Mo ● Replay Badge Overlay (screen-space, crisp like viral original!)
    if (inReplay && replayLocalP > 0.08 && replayLocalP < 0.92) {
      this.drawReplayBadge(ctx, w, h, timeSec);
    }

    return tl;
  }

  private drawStageBackground(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    pal: ThemePalette,
    theme: StageTheme
  ): void {
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle paper grain / blueprint grid
    ctx.strokeStyle = pal.gridColor;
    ctx.lineWidth = 1;
    const step = theme === "blueprint" ? 42 : 56;
    ctx.beginPath();
    for (let x = 0; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    if (theme === "cyber") {
      const g = ctx.createRadialGradient(w * 0.5, h * 0.2, 20, w * 0.5, h * 0.45, Math.max(w, h) * 0.65);
      g.addColorStop(0, "rgba(56, 189, 248, 0.12)");
      g.addColorStop(0.5, "rgba(168, 85, 247, 0.06)");
      g.addColorStop(1, "rgba(9, 12, 22, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }

  private drawHeader(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    config: StudioConfig,
    pal: ThemePalette
  ): void {
    const isWide = config.layout === "strip_1x4";
    const titleSize = Math.round(Math.min(w, h) * (isWide ? 0.062 : 0.064));
    const subSize = Math.round(titleSize * 0.5);
    const topY = isWide ? h * 0.062 : h * 0.048;
    const rawTitle = (config.title || "CPU vs GPU").trim();

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.font = `800 ${titleSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;

    // Iconic Viral Badge Header when title follows "X vs Y" pattern!
    const vsMatch = rawTitle.match(/^(.+?)\s+(vs\.?)\s+(.+)$/i);
    if (vsMatch) {
      const leftTxt = vsMatch[1].trim();
      const midTxt = vsMatch[2].trim().toLowerCase();
      const rightTxt = vsMatch[3].trim();
      const padX = titleSize * 0.36;
      const padY = titleSize * 0.22;
      const gap = titleSize * 0.28;

      const lw = ctx.measureText(leftTxt).width + padX * 2;
      const rw = ctx.measureText(rightTxt).width + padX * 2;
      ctx.font = `700 ${Math.round(titleSize * 0.72)}px "Space Grotesk", "Inter", system-ui, sans-serif`;
      const mw = ctx.measureText(midTxt).width;
      const totalW = lw + gap + mw + gap + rw;
      let curX = (w - totalW) * 0.5;
      const bh = titleSize + padY * 2;
      const by = topY - bh * 0.5;
      const rad = titleSize * 0.24;

      // Left [CPU] Blue Badge
      ctx.fillStyle = "#3B82F6";
      ctx.beginPath();
      ctx.roundRect(curX, by, lw, bh, rad);
      ctx.fill();
      ctx.font = `800 ${titleSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(leftTxt, curX + lw * 0.5, topY + 1);
      curX += lw + gap;

      // Middle "vs"
      ctx.font = `700 ${Math.round(titleSize * 0.72)}px "Space Grotesk", "Inter", system-ui, sans-serif`;
      ctx.fillStyle = pal.subColor;
      ctx.fillText(midTxt, curX + mw * 0.5, topY + 1);
      curX += mw + gap;

      // Right [GPU] Gold Badge
      ctx.fillStyle = "#FACC15";
      ctx.beginPath();
      ctx.roundRect(curX, by, rw, bh, rad);
      ctx.fill();
      ctx.font = `800 ${titleSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;
      ctx.fillStyle = "#0F172A";
      ctx.fillText(rightTxt, curX + rw * 0.5, topY + 1);
    } else {
      ctx.textAlign = "center";
      ctx.fillStyle = pal.titleColor;
      ctx.fillText(rawTitle, w * 0.5, topY);
    }

    if (config.subtitle.trim()) {
      ctx.textAlign = "center";
      ctx.font = `600 ${subSize}px "Inter", system-ui, sans-serif`;
      ctx.fillStyle = pal.subColor;
      ctx.fillText(config.subtitle, w * 0.5, topY + titleSize * 1.15);
    }
    ctx.restore();
  }

  private drawPanelBase(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    config: StudioConfig,
    pal: ThemePalette,
    timeSec: number,
    tl: TimelinePhase
  ): void {
    const r = Math.min(p.w, p.h) * 0.05;
    ctx.save();
    ctx.fillStyle = pal.panelBg;
    ctx.strokeStyle = p.tierIdx === 3 && timeSec >= tl.climaxStart ? pal.accent : pal.panelBorder;
    ctx.lineWidth = p.tierIdx === 3 && timeSec >= tl.climaxStart ? 3.5 : 2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, r);
    ctx.fill();
    ctx.stroke();

    // Panel Tier Label (+ optional user-chosen Vector AI Logo / Uploaded Image / Emoji, default NONE!)
    const labelSize = Math.max(16, Math.round(Math.min(p.w, p.h) * 0.072));
    ctx.font = `800 ${labelSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;
    ctx.fillStyle = p.tierIdx === 3 && timeSec >= tl.climaxImpact ? pal.accent : pal.labelColor;
    ctx.textBaseline = "middle";
    const icon = (config.tierIcons?.[p.tierIdx] || "").trim();
    const text = config.tierLabels[p.tierIdx] || `Tier ${p.tierIdx + 1}`;
    const cy = p.y + labelSize * 1.12;
    const iconImg = getCardIconImage(icon);

    if (iconImg) {
      const iconSize = Math.round(labelSize * 1.22);
      const gap = Math.round(labelSize * 0.3);
      const textW = ctx.measureText(text).width;
      const totalW = iconSize + gap + textW;
      const startX = p.x + (p.w - totalW) * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(startX, cy - iconSize * 0.5, iconSize, iconSize, iconSize * 0.24);
      ctx.clip();
      ctx.drawImage(iconImg, startX, cy - iconSize * 0.5, iconSize, iconSize);
      ctx.restore();
      ctx.textAlign = "left";
      ctx.fillText(text, startX + iconSize + gap, cy + 1);
    } else {
      ctx.textAlign = "center";
      const fullLabel = icon && !icon.startsWith("svg:") && !icon.startsWith("data:") ? `${icon} ${text}` : text;
      ctx.fillText(fullLabel, p.x + p.w * 0.5, cy);
    }
    ctx.restore();
  }

  /** Draw active Drawing Tool (Hand Sketch Pen, Plotter Gantry, Paintbrush, CNC Laser, MS Paint 98!) */
  private drawToolAtTip(
    ctx: CanvasRenderingContext2D,
    tool: DrawingTool,
    p: PanelRect,
    tipX: number,
    tipY: number,
    pal: ThemePalette,
    timeSec: number
  ): void {
    const s = Math.max(16, p.w * 0.085);
    ctx.save();

    if (tool === "gantry") {
      ctx.strokeStyle = pal.gantryRail;
      ctx.lineWidth = Math.max(2.5, p.w * 0.009);
      ctx.beginPath();
      ctx.moveTo(p.x + p.w * 0.04, tipY);
      ctx.lineTo(p.x + p.w * 0.96, tipY);
      ctx.stroke();
      const headS = Math.max(10, p.w * 0.042);
      ctx.fillStyle = pal.gantryHead;
      ctx.beginPath();
      ctx.roundRect(tipX - headS * 0.65, tipY - headS * 0.55, headS * 1.3, headS * 1.1, 4);
      ctx.fill();
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(tipX, tipY, headS * 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (tool === "laser_cnc") {
      // Glowing CNC Laser beam from top rail to exact tip + sparks!
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tipX, p.artY - 12);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
      ctx.fillStyle = "#FEF08A";
      ctx.beginPath();
      ctx.arc(tipX, tipY, 5 + Math.sin(timeSec * 45) * 2, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        const ang = timeSec * 12 + i * 1.5;
        ctx.fillStyle = i % 2 === 0 ? "#FACC15" : "#38BDF8";
        ctx.fillRect(tipX + Math.cos(ang) * 11, tipY + Math.sin(ang) * 9, 3, 3);
      }
    } else if (tool === "brush") {
      // Tilted artist paintbrush + tiny ink splatters around tip!
      const wiggle = Math.sin(timeSec * 22) * 0.05;
      ctx.translate(tipX, tipY);
      ctx.rotate(-0.62 + wiggle);
      ctx.fillStyle = "#1E293B";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(s * 0.35, -s * 0.45);
      ctx.lineTo(-s * 0.18, -s * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#94A3B8";
      ctx.fillRect(-s * 0.15, -s * 0.72, s * 0.44, s * 0.28);
      ctx.fillStyle = "#EA580C";
      ctx.beginPath();
      ctx.roundRect(-s * 0.13, -s * 2.1, s * 0.38, s * 1.42, 6);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.fillStyle = pal.accent;
      for (let i = 0; i < 3; i++) {
        const a = timeSec * 15 + i * 2.2;
        ctx.beginPath();
        ctx.arc(tipX + Math.cos(a) * 12, tipY + Math.sin(a) * 10, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tool === "mspaint") {
      // Retro Windows 98 MS Paint Pixel Pencil!
      ctx.translate(tipX, tipY);
      ctx.rotate(-0.78);
      ctx.fillStyle = "#111827";
      ctx.fillRect(-2, -4, 4, 4);
      ctx.fillStyle = "#FDE68A";
      ctx.fillRect(-4, -12, 8, 8);
      ctx.fillStyle = "#FACC15";
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 2;
      ctx.fillRect(-5, -34, 10, 22);
      ctx.strokeRect(-5, -34, 10, 22);
      ctx.fillStyle = "#FB7185";
      ctx.fillRect(-5, -42, 10, 8);
      ctx.strokeRect(-5, -42, 10, 8);
    } else {
      // DEFAULT: Hand Sketch Pen (tilted wooden/yellow pencil — nib locked at (0,0)!)
      const wiggle = Math.sin(timeSec * 24) * 0.05;
      ctx.translate(tipX, tipY);
      ctx.rotate(-0.68 + wiggle);
      // Graphite tip
      ctx.fillStyle = "#181520";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(s * 0.16, -s * 0.32);
      ctx.lineTo(-s * 0.16, -s * 0.32);
      ctx.closePath();
      ctx.fill();
      // Wood cone
      ctx.fillStyle = "#FDE68A";
      ctx.beginPath();
      ctx.moveTo(-s * 0.16, -s * 0.32);
      ctx.lineTo(s * 0.16, -s * 0.32);
      ctx.lineTo(s * 0.24, -s * 0.68);
      ctx.lineTo(-s * 0.24, -s * 0.68);
      ctx.closePath();
      ctx.fill();
      // Pencil barrel
      ctx.fillStyle = "#F59E0B";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-s * 0.24, -s * 2.15, s * 0.48, s * 1.5, 4);
      ctx.fill();
      ctx.stroke();
      // Pink eraser
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.roundRect(-s * 0.24, -s * 2.48, s * 0.48, s * 0.36, 4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Progressive Tier Reveal supporting ALL 5 Drawing Patterns + ALL 5 Drawing Tools! */
  private drawProgressiveTier(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    art: HTMLCanvasElement,
    tiers: ProcessedTiers,
    progress: number,
    armCount: number,
    config: StudioConfig,
    pal: ThemePalette,
    timeSec: number,
    invertInk = false
  ): void {
    if (progress <= 0) return;
    const pat = config.drawingPattern;

    if (progress >= 0.995) {
      ctx.save();
      if (invertInk) ctx.filter = "invert(1) brightness(1.45)";
      ctx.drawImage(art, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();
      return;
    }

    let tipX = p.artX + p.artSize * 0.5;
    let tipY = p.artY + p.artSize * 0.5;

    ctx.save();
    if (pat === "strokes" && tiers.contourStrokes.length > 0) {
      // 1. HAND-DRAWN STROKES (100% Nib-Locked VideoScribe Mask!):
      // Ink flows strictly out of the pen tip with tight 3.4% nib width — ZERO premature reveal!
      const mSize = art.width;
      const mCtx = this.ensureMaskCanvas(mSize);
      mCtx.clearRect(0, 0, mSize, mSize);
      mCtx.globalCompositeOperation = "source-over";

      const outlineW = Math.max(12, mSize * 0.034);
      let tipNorm = { x: 0.5, y: 0.5 };

      if (p.tierIdx === 0 || tiers.hatchStrokes.length === 0) {
        // Tier 0 (CPU Line-Art): pure contour tracing stroke-by-stroke!
        tipNorm = this.tracePolylinesToMask(mCtx, mSize, tiers.contourStrokes, progress, outlineW);
      } else {
        // Tier 1+ (High-End CPU Shaded): Phase 1 (0..0.52) outlines, Phase 2 (0.52..1.0) diagonal zigzag pencil shading!
        if (progress <= 0.52) {
          tipNorm = this.tracePolylinesToMask(mCtx, mSize, tiers.contourStrokes, progress / 0.52, outlineW);
        } else {
          this.tracePolylinesToMask(mCtx, mSize, tiers.contourStrokes, 1, outlineW);
          const hatchW = Math.max(20, mSize * 0.058);
          tipNorm = this.tracePolylinesToMask(
            mCtx,
            mSize,
            tiers.hatchStrokes,
            (progress - 0.52) / 0.48,
            hatchW
          );
        }
      }

      mCtx.globalCompositeOperation = "source-in";
      mCtx.drawImage(art, 0, 0, mSize, mSize);
      mCtx.globalCompositeOperation = "source-over";

      ctx.save();
      if (invertInk) ctx.filter = "invert(1) brightness(1.45)";
      ctx.drawImage(this.maskCanvas!, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();

      tipX = p.artX + tipNorm.x * p.artSize;
      tipY = p.artY + tipNorm.y * p.artSize;
      this.drawToolAtTip(ctx, config.drawingTool, p, tipX, tipY, pal, timeSec);
    } else if (pat === "spiral") {
      // 3. CENTER SPIRAL OUT (True Archimedean Spiral Mask — reveals strictly behind the nib!)
      const mSize = art.width;
      const mCtx = this.ensureMaskCanvas(mSize);
      mCtx.clearRect(0, 0, mSize, mSize);
      mCtx.globalCompositeOperation = "source-over";

      const turns = 11;
      const maxR = mSize * 0.72;
      const thetaMax = turns * Math.PI * 2;
      const thetaEnd = thetaMax * progress;
      const steps = Math.max(8, Math.ceil(thetaEnd * 14));
      const spiralW = (maxR / turns) * 1.24;

      mCtx.save();
      mCtx.strokeStyle = "#ffffff";
      mCtx.lineWidth = spiralW;
      mCtx.lineCap = "round";
      mCtx.lineJoin = "round";
      mCtx.beginPath();
      let endX = mSize * 0.5;
      let endY = mSize * 0.5;
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * thetaEnd;
        const r = (th / thetaMax) * maxR;
        const sx = mSize * 0.5 + Math.cos(th) * r;
        const sy = mSize * 0.5 + Math.sin(th) * r;
        if (i === 0) mCtx.moveTo(sx, sy);
        else mCtx.lineTo(sx, sy);
        endX = sx;
        endY = sy;
      }
      mCtx.stroke();
      mCtx.restore();

      mCtx.globalCompositeOperation = "source-in";
      mCtx.drawImage(art, 0, 0, mSize, mSize);
      mCtx.globalCompositeOperation = "source-over";

      ctx.save();
      if (invertInk) ctx.filter = "invert(1) brightness(1.45)";
      ctx.drawImage(this.maskCanvas!, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();

      tipX = p.artX + (endX / mSize) * p.artSize;
      tipY = p.artY + (endY / mSize) * p.artSize;
      this.drawToolAtTip(ctx, config.drawingTool, p, tipX, tipY, pal, timeSec);
    } else if (pat === "tiles") {
      // 4. MULTI-CORE TILES (Boustrophedon 6-row sweep inside each tile — 100% tip-locked!)
      const g = 3;
      const tw = p.artSize / g;
      const total = g * g;
      const activeFloat = progress * total;
      const subRows = 6;
      const subRowH = tw / subRows;

      for (let idx = 0; idx < total; idx++) {
        const localP = clamp01(activeFloat - idx);
        if (localP <= 0) continue;
        const c = idx % g;
        const r = Math.floor(idx / g);
        const tx = p.artX + c * tw;
        const ty = p.artY + r * tw;

        ctx.save();
        ctx.beginPath();
        if (localP >= 0.995) {
          ctx.rect(tx, ty, tw + 0.5, tw + 0.5);
        } else {
          const rf = localP * subRows;
          const curR = Math.min(subRows - 1, Math.floor(rf));
          const colP = rf - curR;
          if (curR > 0) ctx.rect(tx, ty, tw + 0.5, curR * subRowH + 0.5);
          const ry = ty + curR * subRowH;
          if (curR % 2 === 0) {
            ctx.rect(tx, ry, tw * colP + 0.5, subRowH + 0.5);
            tipX = tx + tw * colP;
          } else {
            ctx.rect(tx + tw * (1 - colP), ry, tw * colP + 0.5, subRowH + 0.5);
            tipX = tx + tw * (1 - colP);
          }
          tipY = ry + subRowH * 0.5;
        }
        ctx.clip();
        if (invertInk) ctx.filter = "invert(1) brightness(1.45)";
        ctx.drawImage(art, p.artX, p.artY, p.artSize, p.artSize);
        ctx.restore();
      }
      this.drawToolAtTip(ctx, config.drawingTool, p, tipX, tipY, pal, timeSec);
    } else if (pat === "stipple") {
      // 5. STIPPLE DOTS (Boustrophedon-ordered dots — pen moves smoothly row-by-row!)
      const count = Math.floor(tiers.particles.length * progress);
      for (let i = 0; i < count; i++) {
        const pt = tiers.particles[i];
        const px = p.artX + pt.tx * p.artSize;
        const py = p.artY + pt.ty * p.artSize;
        ctx.fillStyle = invertInk ? "#E2E8F0" : `rgb(${Math.round(pt.r * 0.35)},${Math.round(pt.g * 0.35)},${Math.round(pt.b * 0.35)})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(2.2, p.artSize * 0.01), 0, Math.PI * 2);
        ctx.fill();
      }
      if (count > 0) {
        const last = tiers.particles[Math.min(tiers.particles.length - 1, count - 1)];
        tipX = p.artX + last.tx * p.artSize;
        tipY = p.artY + last.ty * p.artSize;
      }
      this.drawToolAtTip(ctx, config.drawingTool, p, tipX, tipY, pal, timeSec);
    } else {
      // 2. X-Y SCANLINE (True 24-row Boustrophedon Plotter — reveals strictly behind exact tipX!)
      const bandH = p.artSize / armCount;
      const rows = Math.max(8, Math.round(24 / armCount));
      const rowH = bandH / rows;

      for (let a = 0; a < armCount; a++) {
        const bandTop = p.artY + a * bandH;
        const rf = progress * rows;
        const curR = Math.min(rows - 1, Math.floor(rf));
        const colP = rf - curR;
        const isEven = curR % 2 === 0;
        const penX = isEven ? p.artX + p.artSize * colP : p.artX + p.artSize * (1 - colP);
        const penY = bandTop + (curR + 0.5) * rowH;

        ctx.save();
        ctx.beginPath();
        if (curR > 0) {
          ctx.rect(p.artX, bandTop, p.artSize, curR * rowH + 0.5);
        }
        const activeY = bandTop + curR * rowH;
        if (isEven) {
          ctx.rect(p.artX, activeY, p.artSize * colP + 0.5, rowH + 0.5);
        } else {
          ctx.rect(penX, activeY, p.artSize * colP + 0.5, rowH + 0.5);
        }
        ctx.clip();
        if (invertInk) ctx.filter = "invert(1) brightness(1.45)";
        ctx.drawImage(art, p.artX, p.artY, p.artSize, p.artSize);
        ctx.restore();

        this.drawToolAtTip(ctx, config.drawingTool, p, penX, penY, pal, timeSec);
      }
    }
    ctx.restore();
  }

  /** GPU: 4x4 = 16 Parallel Tiles drawing simultaneously with mini heads! */
  private drawGpuParallelTiles(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    art: HTMLCanvasElement,
    progress: number,
    pal: ThemePalette,
    timeSec: number
  ): void {
    if (progress <= 0) return;
    const cols = 4;
    const rows = 4;
    const tw = p.artSize / cols;
    const th = p.artSize / rows;

    ctx.save();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = p.artX + c * tw;
        const ty = p.artY + r * th;
        const localP = clamp01((progress - ((r + c) % 3) * 0.04) / 0.88);
        if (localP <= 0) continue;
        const revH = th * localP;

        ctx.save();
        ctx.beginPath();
        ctx.rect(tx, ty, tw + 0.5, revH + 0.5);
        ctx.clip();
        ctx.drawImage(art, p.artX, p.artY, p.artSize, p.artSize);
        ctx.restore();

        if (localP < 0.99) {
          // Subtle parallel tile border + mini green/cyan active dot
          ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(tx, ty, tw, th);
          const hx = tx + tw * (0.2 + 0.6 * (Math.sin(timeSec * 22 + r * 3 + c * 5) * 0.5 + 0.5));
          const hy = ty + revH;
          ctx.fillStyle = "#10B981";
          ctx.beginPath();
          ctx.arc(hx, hy, Math.max(3, tw * 0.08), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  /** SUPER GPU Panel: All 8 Distinct Viral Climax Moves! */
  private drawSuperGpuPanel(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    tiers: ProcessedTiers,
    fxP: number,
    effect: StudioConfig["effect"],
    pal: ThemePalette,
    timeSec: number
  ): void {
    if (fxP <= 0) {
      // Subtle standby pulsing "READY" dot
      ctx.save();
      ctx.fillStyle = pal.subColor;
      ctx.globalAlpha = 0.28 + Math.sin(timeSec * 4) * 0.14;
      ctx.font = `700 ${Math.max(12, Math.round(p.w * 0.042))}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("STANDBY", p.x + p.w * 0.5, p.artY + p.artSize * 0.5);
      ctx.restore();
      return;
    }

    const cx = p.artX + p.artSize * 0.5;
    const cy = p.artY + p.artSize * 0.5;

    ctx.save();
    // Clip cleanly inside panel
    ctx.beginPath();
    ctx.roundRect(p.x + 2, p.y + 2, p.w - 4, p.h - 4, Math.min(p.w, p.h) * 0.048);
    ctx.clip();

    if (effect === "paintball") {
      // 1. PAINTBALL GATLING (Viral Classic: 3D tilted board + black GPU cannon blasting RGB paintballs!)
      const tilt = fxP < 0.72 ? Math.sin(Math.min(1, fxP / 0.72) * Math.PI) : 0;
      const scaleX = 1 - tilt * 0.28;
      const skewY = tilt * 0.16;

      // Draw tilted target artwork once paintballs hit (fxP > 0.36)
      if (fxP > 0.36) {
        const rev = easeOutCubic((fxP - 0.36) / 0.45);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.transform(scaleX, skewY, 0, 1, 0, 0);
        ctx.globalAlpha = rev;
        ctx.drawImage(tiers.superGpuColor, -p.artSize * 0.5, -p.artSize * 0.5, p.artSize, p.artSize);
        ctx.restore();
      }

      // Black 10,000-barrel GPU Gatling Block sliding in from right!
      if (fxP < 0.85) {
        const slide = fxP < 0.18 ? easeOutCubic(fxP / 0.18) : fxP > 0.68 ? 1 - easeOutCubic((fxP - 0.68) / 0.17) : 1;
        const gw = p.w * 0.24;
        const gh = p.artSize * 0.62;
        const gx = p.x + p.w - gw * slide + p.w * 0.02;
        const gy = cy - gh * 0.5;
        ctx.fillStyle = "#0F172A";
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 10);
        ctx.fill();
        ctx.stroke();
        // Nozzle array dots
        ctx.fillStyle = "#FACC15";
        for (let r = 0; r < 6; r++) {
          ctx.beginPath();
          ctx.arc(gx + 10, gy + gh * (0.14 + r * 0.145), 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Flying RGB Paintball Storm from cannon -> exact artwork pixels!
      if (fxP > 0.12 && fxP < 0.78) {
        const blastP = clamp01((fxP - 0.12) / 0.56);
        const count = Math.min(tiers.particles.length, 900);
        const step = Math.max(1, Math.floor(tiers.particles.length / count));
        for (let i = 0; i < tiers.particles.length; i += step) {
          const pt = tiers.particles[i];
          const delay = ((pt.seed % 100) / 100) * 0.35;
          const u = clamp01((blastP - delay) / 0.65);
          if (u <= 0 || u >= 1) continue;
          const sx = p.x + p.w * 0.92;
          const sy = cy + (((pt.seed >> 8) % 100) / 100 - 0.5) * p.artSize * 0.52;
          const tx = p.artX + pt.tx * p.artSize;
          const ty = p.artY + pt.ty * p.artSize;
          const eu = easeOutCubic(u);
          const bx = sx + (tx - sx) * eu;
          const by = sy + (ty - sy) * eu - Math.sin(u * Math.PI) * p.h * 0.05;
          ctx.fillStyle = `rgb(${pt.r},${pt.g},${pt.b})`;
          ctx.beginPath();
          ctx.arc(bx, by, Math.max(2.5, p.artSize * 0.011 * (1 - u * 0.35)), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (effect === "laser") {
      // 2. HYPER LASER SWEEP
      const sweep = easeOutCubic(clamp01(fxP / 0.68));
      const beamX = p.artX + p.artSize * sweep;
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.artX, p.artY, p.artSize * sweep, p.artSize);
      ctx.clip();
      ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();
      if (fxP < 0.76) {
        const lg = ctx.createLinearGradient(beamX - 24, 0, beamX + 18, 0);
        lg.addColorStop(0, "rgba(56, 189, 248, 0)");
        lg.addColorStop(0.5, "#38BDF8");
        lg.addColorStop(0.7, "#FFFFFF");
        lg.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = lg;
        ctx.fillRect(beamX - 24, p.artY - 14, 42, p.artSize + 28);
      }
    } else if (effect === "stamp") {
      // 3. TITAN STAMP SLAM
      if (fxP >= 0.35) {
        ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
      }
      if (fxP < 0.78) {
        const slam = fxP < 0.35 ? easeInOutCubic(fxP / 0.35) : 1 - easeOutCubic((fxP - 0.35) / 0.43);
        const stScale = 2.1 - slam * 1.1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(stScale, stScale);
        ctx.globalAlpha = fxP < 0.35 ? 0.95 : Math.max(0, 1 - (fxP - 0.35) / 0.43);
        ctx.fillStyle = "#1E293B";
        ctx.strokeStyle = "#FACC15";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-p.artSize * 0.44, -p.artSize * 0.22, p.artSize * 0.88, p.artSize * 0.44, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FACC15";
        ctx.font = `900 ${Math.round(p.artSize * 0.13)}px "Space Grotesk", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SUPER GPU", 0, 0);
        ctx.restore();
      }
      if (fxP >= 0.35 && fxP < 0.75) {
        const ring = (fxP - 0.35) / 0.4;
        ctx.strokeStyle = `rgba(250, 204, 21, ${1 - ring})`;
        ctx.lineWidth = 8 * (1 - ring);
        ctx.beginPath();
        ctx.arc(cx, cy, p.artSize * (0.2 + ring * 0.55), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (effect === "vortex") {
      // 4. QUANTUM VORTEX SNAP
      const snapP = easeOutCubic(clamp01(fxP / 0.72));
      if (fxP > 0.58) {
        ctx.save();
        ctx.globalAlpha = clamp01((fxP - 0.58) / 0.24);
        ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
        ctx.restore();
      }
      if (fxP < 0.8) {
        const step = Math.max(1, Math.floor(tiers.particles.length / 850));
        for (let i = 0; i < tiers.particles.length; i += step) {
          const pt = tiers.particles[i];
          const tx = p.artX + pt.tx * p.artSize;
          const ty = p.artY + pt.ty * p.artSize;
          const ang = (pt.seed % 360) * (Math.PI / 180) + (1 - snapP) * 7.5;
          const rad = (1 - snapP) * p.artSize * 0.68;
          const px = tx + Math.cos(ang) * rad;
          const py = ty + Math.sin(ang) * rad;
          ctx.fillStyle = `rgb(${pt.r},${pt.g},${pt.b})`;
          ctx.fillRect(px, py, Math.max(3, p.artSize * 0.015), Math.max(3, p.artSize * 0.015));
        }
      }
    } else if (effect === "matrix") {
      // 5. TENSOR MATRIX RAIN
      const rev = easeOutCubic(clamp01(fxP / 0.74));
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.artX, p.artY, p.artSize, p.artSize * rev);
      ctx.clip();
      ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();
      if (fxP < 0.85) {
        ctx.fillStyle = "#22C55E";
        ctx.font = `700 ${Math.max(11, Math.round(p.artSize * 0.045))}px "JetBrains Mono", monospace`;
        const cols = 16;
        for (let c = 0; c < cols; c++) {
          const x = p.artX + (c + 0.5) * (p.artSize / cols);
          const y = p.artY + ((fxP * 1.4 + (c * 0.17) % 1) % 1) * p.artSize;
          ctx.globalAlpha = 1 - fxP * 0.9;
          ctx.fillText(c % 2 === 0 ? "1" : "0", x, y);
        }
        ctx.globalAlpha = 1;
      }
    } else if (effect === "cuda_wave") {
      // 6. CUDA CORE TILE WAVE (12x12 = 144 mini 3D flipping tiles!)
      const grid = 12;
      const tw = p.artSize / grid;
      for (let r = 0; r < grid; r++) {
        for (let c = 0; c < grid; c++) {
          const diag = (r + c) / (grid * 2);
          const tp = clamp01((fxP - diag * 0.45) / 0.32);
          if (tp <= 0) continue;
          const sx = Math.abs(Math.cos((1 - tp) * Math.PI * 0.5));
          const tx = p.artX + c * tw;
          const ty = p.artY + r * tw;
          ctx.save();
          ctx.translate(tx + tw * 0.5, ty + tw * 0.5);
          ctx.scale(Math.max(0.05, sx), 1);
          ctx.drawImage(
            tiers.superGpuColor,
            (c / grid) * tiers.size,
            (r / grid) * tiers.size,
            tiers.size / grid,
            tiers.size / grid,
            -tw * 0.5,
            -tw * 0.5,
            tw + 0.6,
            tw + 0.6
          );
          ctx.restore();
        }
      }
    } else if (effect === "supernova") {
      // 7. SUPERNOVA CANNON (4 corners blast pixel confetti into white flash -> HD reveal!)
      if (fxP > 0.45) {
        ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
      }
      if (fxP < 0.72) {
        const u = easeOutCubic(clamp01(fxP / 0.55));
        const corners = [
          [p.x, p.y],
          [p.x + p.w, p.y],
          [p.x, p.y + p.h],
          [p.x + p.w, p.y + p.h]
        ];
        const step = Math.max(1, Math.floor(tiers.particles.length / 700));
        for (let i = 0; i < tiers.particles.length; i += step) {
          const pt = tiers.particles[i];
          const [sx, sy] = corners[pt.seed % 4];
          const tx = p.artX + pt.tx * p.artSize;
          const ty = p.artY + pt.ty * p.artSize;
          ctx.fillStyle = `rgb(${pt.r},${pt.g},${pt.b})`;
          ctx.beginPath();
          ctx.arc(sx + (tx - sx) * u, sy + (ty - sy) * u, Math.max(2.5, p.artSize * 0.012), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (fxP > 0.38 && fxP < 0.68) {
        const flash = Math.sin(((fxP - 0.38) / 0.3) * Math.PI);
        ctx.fillStyle = `rgba(255, 255, 255, ${flash * 0.75})`;
        ctx.fillRect(p.x, p.y, p.w, p.h);
      }
    } else {
      // 8. HOLO 3D PRINTER (Bottom-up cyan hologram wireframe + solidifying scan ring!)
      const scan = easeOutCubic(clamp01(fxP / 0.78));
      const scanY = p.artY + p.artSize * (1 - scan);
      // Faint cyan blueprint sketch ahead of scan
      ctx.save();
      ctx.globalAlpha = 0.35 * (1 - scan);
      ctx.drawImage(tiers.cpuSketch, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();
      // Solid HD color below scan line
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.artX, scanY, p.artSize, p.artSize * scan);
      ctx.clip();
      ctx.drawImage(tiers.superGpuColor, p.artX, p.artY, p.artSize, p.artSize);
      ctx.restore();
      if (fxP < 0.82) {
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(p.artX - 8, scanY);
        ctx.lineTo(p.artX + p.artSize + 8, scanY);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  /** Iconic viral speed-comparison timer below each character (e.g. 13.0s · 7.9s · 4.6s · 0.42s)! */
  private drawTierSpeedTimer(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    timeSec: number,
    tl: TimelinePhase,
    pal: ThemePalette
  ): void {
    const spans: [number, number][] = [
      [tl.t0Start, tl.t0End],
      [tl.t1Start, tl.t1End],
      [tl.t2Start, tl.t2End],
      [tl.climaxStart, tl.climaxEnd]
    ];
    const [s, e] = spans[p.tierIdx];
    const started = timeSec >= s;
    const finished = timeSec >= e;
    const elapsed = started ? Math.min(e - s, timeSec - s) : 0;
    const label = !started ? "0.0s" : p.tierIdx === 3 ? `${elapsed.toFixed(2)}s` : `${elapsed.toFixed(1)}s`;

    const fs = Math.max(13, Math.round(Math.min(p.w, p.h) * 0.056));
    const ty = p.y + p.h - fs * 0.95;
    ctx.save();
    ctx.font = `800 ${fs}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (finished && p.tierIdx === 3) {
      const tw = ctx.measureText(label).width + fs * 1.1;
      const th = fs * 1.48;
      ctx.fillStyle = "rgba(16, 185, 129, 0.18)";
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(p.x + p.w * 0.5 - tw * 0.5, ty - th * 0.5, tw, th, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#10B981";
      ctx.fillText(label, p.x + p.w * 0.5, ty + 0.5);
    } else {
      ctx.fillStyle = finished ? pal.labelColor : started ? pal.accent : pal.subColor;
      ctx.globalAlpha = started ? 1 : 0.45;
      ctx.fillText(label, p.x + p.w * 0.5, ty);
    }
    ctx.restore();
  }

  private drawBenchmarkOverlay(
    ctx: CanvasRenderingContext2D,
    p: PanelRect,
    timeSec: number,
    tl: TimelinePhase,
    pal: ThemePalette
  ): void {
    const specs = [
      { cores: "1 Core · 0.08 TF", start: tl.t0Start, end: tl.t0End },
      { cores: "16 Cores · 1.2 TF", start: tl.t1Start, end: tl.t1End },
      { cores: "16,384 CUDA · 82 TF", start: tl.t2Start, end: tl.t2End },
      { cores: "1M+ Tensor · 2000 TF", start: tl.climaxStart, end: tl.climaxEnd }
    ][p.tierIdx];

    const elapsed = Math.max(0, Math.min(specs.end - specs.start, timeSec - specs.start));
    const fs = Math.max(11, Math.round(p.w * 0.036));
    ctx.save();
    ctx.font = `700 ${fs}px "JetBrains Mono", monospace`;
    ctx.fillStyle = pal.subColor;
    ctx.textAlign = "left";
    ctx.fillText(specs.cores, p.x + 12, p.y + p.h - 12);
    ctx.textAlign = "right";
    ctx.fillStyle = p.tierIdx === 3 && timeSec >= tl.climaxEnd ? "#10B981" : pal.accent;
    ctx.fillText(`${elapsed.toFixed(2)}s`, p.x + p.w - 12, p.y + p.h - 12);
    ctx.restore();
  }

  private drawReplayBadge(ctx: CanvasRenderingContext2D, w: number, h: number, timeSec: number): void {
    const fs = Math.max(18, Math.round(Math.min(w, h) * 0.034));
    const bw = fs * 6.2;
    const bh = fs * 1.9;
    const bx = w * 0.05;
    const by = h * 0.04;
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 999);
    ctx.fill();
    ctx.stroke();

    // Blinking red ● dot
    const blink = Math.sin(timeSec * 8) > -0.2;
    if (blink) {
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.arc(bx + bh * 0.52, by + bh * 0.5, fs * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 ${fs}px "Inter", system-ui, sans-serif`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Replay", bx + bh * 0.92, by + bh * 0.52);
    ctx.restore();
  }
}
