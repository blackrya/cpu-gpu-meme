import type { PixelParticle, ProcessedTiers } from "../types";

export type ImageSource = HTMLImageElement | HTMLCanvasElement | ImageBitmap;

function drawFitCentered(src: ImageSource, size: number, padRatio = 0.03): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const sw = "naturalWidth" in src ? src.naturalWidth || src.width : src.width;
  const sh = "naturalHeight" in src ? src.naturalHeight || src.height : src.height;
  const pad = size * padRatio;
  const maxDim = size - pad * 2;
  const scale = Math.min(maxDim / Math.max(1, sw), maxDim / Math.max(1, sh));
  const dw = sw * scale;
  const dh = sh * scale;
  ctx.drawImage(src, (size - dw) * 0.5, (size - dh) * 0.5, dw, dh);
  return c;
}

/**
 * Corner-seeded BFS flood-fill solid background remover with soft alpha feathering.
 * Ideal for AI-generated images on flat white/solid studio backgrounds!
 */
function stripSolidBackground(canvas: HTMLCanvasElement, tolerance: number): HTMLCanvasElement {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;

  // Sample 4 corners; if already transparent, skip removal
  const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
  let opaqueCorners = 0;
  let br = 0, bg = 0, bb = 0;
  for (const idx of corners) {
    if (d[idx + 3] > 200) {
      opaqueCorners++;
      br += d[idx];
      bg += d[idx + 1];
      bb += d[idx + 2];
    }
  }
  if (opaqueCorners === 0) return canvas;
  br /= opaqueCorners;
  bg /= opaqueCorners;
  bb /= opaqueCorners;

  const tolSq = (tolerance * 1.75) * (tolerance * 1.75);
  const softTolSq = (tolerance * 2.4) * (tolerance * 2.4);
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfMatch = (x: number, y: number) => {
    const pos = y * w + x;
    if (visited[pos]) return;
    const i = pos * 4;
    if (d[i + 3] < 20) {
      visited[pos] = 1;
      queue[tail++] = pos;
      return;
    }
    const dr = d[i] - br;
    const dg = d[i + 1] - bg;
    const db = d[i + 2] - bb;
    const distSq = dr * dr + dg * dg + db * db;
    if (distSq <= tolSq) {
      visited[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfMatch(x, 0);
    pushIfMatch(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfMatch(0, y);
    pushIfMatch(w - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const x = pos % w;
    const y = (pos - x) / w;
    d[pos * 4 + 3] = 0;
    if (x > 0) pushIfMatch(x - 1, y);
    if (x < w - 1) pushIfMatch(x + 1, y);
    if (y > 0) pushIfMatch(x, y - 1);
    if (y < h - 1) pushIfMatch(x, y + 1);
  }

  // Soft 1px anti-aliased edge feathering for crisp cutout
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const pos = y * w + x;
      if (visited[pos]) continue;
      if (visited[pos - 1] || visited[pos + 1] || visited[pos - w] || visited[pos + w]) {
        const i = pos * 4;
        const dr = d[i] - br;
        const dg = d[i + 1] - bg;
        const db = d[i + 2] - bb;
        const distSq = dr * dr + dg * dg + db * db;
        if (distSq < softTolSq) {
          const factor = Math.max(0.25, (distSq - tolSq) / Math.max(1, softTolSq - tolSq));
          d[i + 3] = Math.round(d[i + 3] * factor);
        }
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

/**
 * Compute Sobel edge magnitude + luminance arrays once, then derive:
 * - Tier 0 (CPU): Crisp B&W Line-Art Sketch
 * - Tier 1 (High-End CPU): Pencil-Shaded Grayscale with cross-hatch tone
 * - Tier 2 (GPU): 3D Clay Monochrome Ambient-Occlusion look
 * - Tier 3 (Super GPU): Full-Color HD + 4,200 sampled RGB pixel particles
 */
function buildTiersFromColorCanvas(colorCanvas: HTMLCanvasElement): ProcessedTiers {
  const size = colorCanvas.width;
  const ctx = colorCanvas.getContext("2d", { willReadFrequently: true })!;
  const src = ctx.getImageData(0, 0, size, size);
  const sd = src.data;

  const luma = new Float32Array(size * size);
  const alpha = new Uint8Array(size * size);
  for (let i = 0, p = 0; i < sd.length; i += 4, p++) {
    alpha[p] = sd[i + 3];
    luma[p] = 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
  }

  const edge = new Float32Array(size * size);
  for (let y = 1; y < size - 1; y++) {
    const row = y * size;
    for (let x = 1; x < size - 1; x++) {
      const p = row + x;
      if (alpha[p] < 20) continue;
      const tl = alpha[p - size - 1] < 20 ? 255 : luma[p - size - 1];
      const tc = alpha[p - size] < 20 ? 255 : luma[p - size];
      const tr = alpha[p - size + 1] < 20 ? 255 : luma[p - size + 1];
      const ml = alpha[p - 1] < 20 ? 255 : luma[p - 1];
      const mr = alpha[p + 1] < 20 ? 255 : luma[p + 1];
      const bl = alpha[p + size - 1] < 20 ? 255 : luma[p + size - 1];
      const bc = alpha[p + size] < 20 ? 255 : luma[p + size];
      const br = alpha[p + size + 1] < 20 ? 255 : luma[p + size + 1];
      const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      edge[p] = Math.min(255, Math.hypot(gx, gy) * 0.68);
    }
  }

  const makeCanvas = () => {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return c;
  };

  // Tier 0: CPU Line-Art Sketch (black graphite ink lines on transparent background)
  const cpuSketch = makeCanvas();
  const c0 = cpuSketch.getContext("2d")!;
  const img0 = c0.createImageData(size, size);
  const d0 = img0.data;

  // Tier 1: High-End CPU Pencil-Shaded Grayscale
  const highCpuShaded = makeCanvas();
  const c1 = highCpuShaded.getContext("2d")!;
  const img1 = c1.createImageData(size, size);
  const d1 = img1.data;

  // Tier 2: GPU 3D Clay Monochrome Ambient-Occlusion
  const gpuClay = makeCanvas();
  const c2 = gpuClay.getContext("2d")!;
  const img2 = c2.createImageData(size, size);
  const d2 = img2.data;

  for (let y = 0; y < size; y++) {
    const row = y * size;
    for (let x = 0; x < size; x++) {
      const p = row + x;
      const i = p * 4;
      const a = alpha[p];
      if (a < 18) continue;
      const e = edge[p];
      const lum = luma[p];

      // Tier 0: Ultra-crisp fine-liner ink Line-Art (no muddy gray fills)
      const inkStrength = e > 36 ? Math.min(255, (e - 32) * 2.8) : 0;
      if (inkStrength > 18) {
        d0[i] = 28;
        d0[i + 1] = 26;
        d0[i + 2] = 38;
        d0[i + 3] = Math.round((inkStrength * a) / 255);
      }

      // Tier 1: Authentic Graphite Pencil Cross-Hatch Sketch (distinct diagonal strokes + darker ink!)
      const hatchA = ((x + y) % 6 === 0 && lum < 195) ? -42 : 0;
      const hatchB = ((x - y + 1024) % 9 === 0 && lum < 130) ? -36 : 0;
      const shade = Math.max(20, Math.min(235, lum * 0.58 + 78 + hatchA + hatchB - e * 0.72));
      d1[i] = shade;
      d1[i + 1] = shade - 2;
      d1[i + 2] = shade - 5;
      d1[i + 3] = a;

      // Tier 2: Smooth Bright 3D Matte White/Silver Clay Render (soft studio AO, NO harsh dark ink!)
      const normY = y / size;
      const normX = x / size;
      const topRim = (1 - normY) * 26 + (1 - normX) * 10;
      const clay = Math.max(115, Math.min(253, lum * 0.42 + 132 + topRim - e * 0.06));
      d2[i] = Math.min(255, clay + 3);
      d2[i + 1] = Math.min(255, clay + 4);
      d2[i + 2] = Math.min(255, clay + 10);
      d2[i + 3] = a;
    }
  }

  c0.putImageData(img0, 0, 0);
  c1.putImageData(img1, 0, 0);
  c2.putImageData(img2, 0, 0);

  // Sample ~4,200 colorful opaque pixels for Paintball Gatling, Quantum Vortex & Supernova!
  const particles: PixelParticle[] = [];
  const step = Math.max(4, Math.round(size / 76));
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const i = (y * size + x) * 4;
      if (sd[i + 3] < 40) continue;
      particles.push({
        tx: x / size,
        ty: y / size,
        r: sd[i],
        g: sd[i + 1],
        b: sd[i + 2],
        a: sd[i + 3] / 255,
        seed: ((x * 73856093) ^ (y * 19349663)) >>> 0
      });
    }
  }

  // Extract real ordered contour points (greedy nearest-neighbor trace along Sobel edges!)
  // so "Hand-Drawn Strokes" traces actual outlines of ANY image like a real artist!
  const rawEdges: { x: number; y: number }[] = [];
  const eStep = Math.max(4, Math.round(size / 84));
  for (let y = eStep; y < size - eStep; y += eStep) {
    for (let x = eStep; x < size - eStep; x += eStep) {
      const p = y * size + x;
      if (alpha[p] > 30 && edge[p] > 42) {
        rawEdges.push({ x: x / size, y: y / size });
      }
    }
  }
  const contourPoints: { x: number; y: number }[] = [];
  if (rawEdges.length > 0) {
    const used = new Uint8Array(rawEdges.length);
    let curIdx = 0;
    used[0] = 1;
    contourPoints.push(rawEdges[0]);
    const maxPts = Math.min(rawEdges.length, 480);
    for (let k = 1; k < maxPts; k++) {
      const cur = rawEdges[curIdx];
      let bestIdx = -1;
      let bestDist = 1e9;
      for (let j = 0; j < rawEdges.length; j++) {
        if (used[j]) continue;
        const dx = rawEdges[j].x - cur.x;
        const dy = rawEdges[j].y - cur.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDist) {
          bestDist = d2;
          bestIdx = j;
        }
      }
      if (bestIdx < 0) break;
      used[bestIdx] = 1;
      curIdx = bestIdx;
      contourPoints.push(rawEdges[bestIdx]);
    }
  }

  return {
    size,
    cpuSketch,
    highCpuShaded,
    gpuClay,
    superGpuColor: colorCanvas,
    particles,
    contourPoints
  };
}

export function processSingleImage(
  src: ImageSource,
  removeBg: boolean,
  bgTolerance: number,
  size = 512
): ProcessedTiers {
  let base = drawFitCentered(src, size, 0.03);
  if (removeBg) {
    base = stripSolidBackground(base, bgTolerance);
  }
  return buildTiersFromColorCanvas(base);
}

export function processFourCustomImages(
  sources: [ImageSource, ImageSource, ImageSource, ImageSource],
  removeBg: boolean,
  bgTolerance: number,
  size = 512
): ProcessedTiers {
  const prep = (s: ImageSource) => {
    let c = drawFitCentered(s, size, 0.03);
    if (removeBg) c = stripSolidBackground(c, bgTolerance);
    return c;
  };
  const c0 = prep(sources[0]);
  const c1 = prep(sources[1]);
  const c2 = prep(sources[2]);
  const c3 = prep(sources[3]);
  const full = buildTiersFromColorCanvas(c3);
  return {
    size,
    cpuSketch: c0,
    highCpuShaded: c1,
    gpuClay: c2,
    superGpuColor: c3,
    particles: full.particles,
    contourPoints: full.contourPoints
  };
}

export function loadImageFromFile(file: File | Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Invalid image file"));
    };
    img.src = url;
  });
}

export async function loadImageFromUrl(rawUrl: string): Promise<HTMLImageElement> {
  const tryLoad = (url: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Load failed"));
      img.src = url;
    });

  try {
    return await tryLoad(rawUrl);
  } catch {
    // Fallback to SSRF-safe Cloudflare Pages proxy so Canvas export stays untainted!
    return await tryLoad(`/api/img-proxy?url=${encodeURIComponent(rawUrl)}`);
  }
}
