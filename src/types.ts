export type LangCode = "en" | "vi" | "ja" | "zh" | "ko";

export type SuperGpuEffect =
  | "paintball"
  | "laser"
  | "stamp"
  | "vortex"
  | "matrix"
  | "cuda_wave"
  | "supernova"
  | "holo";

export type LayoutMode =
  | "classic_2x2"
  | "strip_1x4"
  | "duel_1v1"
  | "tier_3"
  | "benchmark_hud";

export type StageTheme = "cream" | "white" | "cyber" | "blueprint";

export type PacingPreset = "fast" | "balanced" | "classic";

export type ExportQuality = "720p" | "1080p";

export interface PixelParticle {
  tx: number; // normalized 0..1 inside artwork square
  ty: number;
  r: number;
  g: number;
  b: number;
  a: number;
  seed: number;
}

export interface ProcessedTiers {
  size: number;
  cpuSketch: HTMLCanvasElement;
  highCpuShaded: HTMLCanvasElement;
  gpuClay: HTMLCanvasElement;
  superGpuColor: HTMLCanvasElement;
  particles: PixelParticle[];
}

export interface StudioConfig {
  lang: LangCode;
  uiTheme: "dark" | "light";
  title: string;
  subtitle: string;
  tierLabels: [string, string, string, string];
  effect: SuperGpuEffect;
  layout: LayoutMode;
  stageTheme: StageTheme;
  pacing: PacingPreset;
  slowMoReplay: boolean;
  sfxEnabled: boolean;
  removeBg: boolean;
  bgTolerance: number; // 0..90
  proFourImageMode: boolean;
  exportQuality: ExportQuality;
  exportFps: 30 | 60;
}

export interface TimelinePhase {
  totalDuration: number;
  // Start & end times (seconds) for each of the 4 tiers
  t0Start: number;
  t0End: number;
  t1Start: number;
  t1End: number;
  t2Start: number;
  t2End: number;
  climaxStart: number;
  climaxImpact: number;
  climaxEnd: number;
  replayStart: number;
  replayEnd: number;
  holdEnd: number;
}

export interface SampleArt {
  id: string;
  name: Record<LangCode, string>;
  subtitle: Record<LangCode, string>;
  tag: string;
  draw: (ctx: CanvasRenderingContext2D, s: number) => void;
}
