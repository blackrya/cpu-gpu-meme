import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import type { ProcessedTiers, StudioConfig } from "../types";
import type { AudioEngine } from "./AudioEngine";
import { computeTimeline, getStageDimensions, RaceRenderer } from "./RaceRenderer";

export interface ExportResult {
  blob: Blob;
  ext: "mp4" | "webm";
  filename: string;
}

/**
 * Deterministic 60fps Video Exporter:
 * 1) Primary path: WebCodecs VideoEncoder (H.264) + mp4-muxer -> crisp social-ready .mp4!
 * 2) Automatic fallback: MediaRecorder (with live procedural AudioEngine stream) -> .mp4 / .webm!
 */
export async function exportRaceVideo(
  config: StudioConfig,
  tiers: ProcessedTiers,
  audio: AudioEngine,
  onProgress: (pct: number) => void,
  signal?: AbortSignal
): Promise<ExportResult> {
  const { w, h } = getStageDimensions(config.layout, config.exportQuality);
  const fps = config.exportFps;
  const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
  const totalFrames = Math.ceil(tl.totalDuration * fps);

  const offCanvas = document.createElement("canvas");
  offCanvas.width = w;
  offCanvas.height = h;
  const ctx = offCanvas.getContext("2d")!;
  const renderer = new RaceRenderer();

  const canUseWebCodecs =
    typeof window !== "undefined" &&
    "VideoEncoder" in window &&
    "VideoFrame" in window &&
    !config.sfxEnabled; // When SFX is enabled, MediaRecorder captures live audio+video cleanly in one pass; silent fast render uses WebCodecs MP4!

  if (canUseWebCodecs) {
    try {
      const target = new ArrayBufferTarget();
      const muxer = new Muxer({
        target,
        video: { codec: "avc", width: w, height: h },
        fastStart: "in-memory"
      });

      const encoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => {
          throw e;
        }
      });

      encoder.configure({
        codec: "avc1.4d002a",
        width: w,
        height: h,
        bitrate: config.exportQuality === "1080p" ? 8_000_000 : 4_500_000,
        framerate: fps
      });

      for (let f = 0; f < totalFrames; f++) {
        if (signal?.aborted) {
          try { encoder.close(); } catch {}
          throw new DOMException("Export cancelled", "AbortError");
        }
        const tSec = f / fps;
        renderer.renderFrame(ctx, w, h, tSec, config, tiers);
        const frame = new VideoFrame(offCanvas, {
          timestamp: Math.round((f * 1_000_000) / fps),
          duration: Math.round(1_000_000 / fps)
        });
        encoder.encode(frame, { keyFrame: f % (fps * 2) === 0 });
        frame.close();

        if (f % 8 === 0) {
          onProgress(Math.round((f / totalFrames) * 95));
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      await encoder.flush();
      muxer.finalize();
      onProgress(100);
      const blob = new Blob([target.buffer], { type: "video/mp4" });
      return { blob, ext: "mp4", filename: `cpu-gpu-meme-${config.effect}-${config.layout}.mp4` };
    } catch (err) {
      if (signal?.aborted || (err instanceof DOMException && err.name === "AbortError")) {
        throw err;
      }
      // Gracefully fall through to MediaRecorder
    }
  }

  // Real-time MediaRecorder with live canvas + procedural Foley SFX audio track!
  const videoStream = offCanvas.captureStream(fps);
  const combined = new MediaStream();
  videoStream.getVideoTracks().forEach((t) => combined.addTrack(t));
  if (config.sfxEnabled) {
    const aStream = audio.getAudioStream();
    aStream?.getAudioTracks().forEach((t) => combined.addTrack(t));
  }

  const mimeCandidates = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm"
  ];
  const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
  const isMp4 = mimeType.includes("mp4");

  const recorder = new MediaRecorder(combined, {
    ...(mimeType ? { mimeType } : {}),
    videoBitsPerSecond: config.exportQuality === "1080p" ? 8_000_000 : 4_500_000
  });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType || "video/webm" }));
    recorder.onerror = () => reject(new Error("Recording failed"));
  });

  renderer.resetAudioTriggers();
  recorder.start(120);

  const startMs = performance.now();
  try {
    await new Promise<void>((resolve, reject) => {
      const step = () => {
        if (signal?.aborted) {
          if (recorder.state !== "inactive") recorder.stop();
          reject(new DOMException("Export cancelled", "AbortError"));
          return;
        }
        const elapsed = (performance.now() - startMs) / 1000;
        renderer.renderFrame(ctx, w, h, Math.min(tl.totalDuration, elapsed), config, tiers, {
          onWorkTick: (tier) => audio.playWorkTick(tier),
          onClimax: () => audio.playClimax(config.effect),
          onReplayWhoosh: () => audio.playReplayWhoosh()
        });
        onProgress(Math.min(99, Math.round((elapsed / tl.totalDuration) * 100)));
        if (elapsed >= tl.totalDuration) {
          if (recorder.state !== "inactive") recorder.stop();
          resolve();
        } else {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    });

    const blob = await donePromise;
    onProgress(100);
    const ext = isMp4 ? "mp4" : "webm";
    return { blob, ext, filename: `cpu-gpu-meme-${config.effect}-${config.layout}.${ext}` };
  } finally {
    videoStream.getTracks().forEach((t) => t.stop());
  }
}
