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

export type RaceMode = "sequential" | "parallel" | "staggered" | "climax_only";

export type DrawingTool = "pen" | "gantry" | "brush" | "laser_cnc" | "mspaint";

export type DrawingPattern = "strokes" | "scanline" | "spiral" | "tiles" | "stipple";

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

export interface StrokePoint {
  x: number; // normalized 0..1
  y: number;
}

export interface ProcessedTiers {
  size: number;
  cpuSketch: HTMLCanvasElement;
  highCpuShaded: HTMLCanvasElement;
  gpuClay: HTMLCanvasElement;
  superGpuColor: HTMLCanvasElement;
  particles: PixelParticle[];
  /** Ordered real contour points traced for Hand-Drawn Strokes reveal! */
  contourPoints: StrokePoint[];
  /** Separate continuous contour polylines (pen lifts between strokes!) */
  contourStrokes: StrokePoint[][];
  /** Diagonal zigzag shading polylines covering opaque pixels for Tier 1/2 shading! */
  hatchStrokes: StrokePoint[][];
}

export interface StudioConfig {
  lang: LangCode;
  uiTheme: "dark" | "light";
  title: string;
  subtitle: string;
  tierLabels: [string, string, string, string];
  tierIcons: [string, string, string, string];
  effect: SuperGpuEffect;
  raceMode: RaceMode;
  drawingTool: DrawingTool;
  drawingPattern: DrawingPattern;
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
