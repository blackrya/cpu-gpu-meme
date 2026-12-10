export type IconGroupId = "ai_models" | "ai_coding" | "hardware";

export interface CardIconDef {
  id: string;
  name: string;
  group: IconGroupId;
  svg: string;
}

export const MEME_EMOJIS: string[] = [
  "🤡", "💀", "😭", "🗿", "😎", "🧑‍💻", "🎨",
  "🖍️", "☕", "🔥", "👑", "🐢", "🚀", "💩"
];

export const CARD_ICONS: CardIconDef[] = [
  // 1. AI MODELS (12)
  {
    id: "openai",
    name: "OpenAI / ChatGPT",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#10a37f"/><g fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="7.5"/><path d="M32 14c6 0 11 4.5 11 10.5 0 3.2-1.5 6-3.8 7.8"/><path d="M47.6 23c3 5.2 1.2 11.8-4 14.8-2.8 1.6-6 1.7-8.7.6"/><path d="M47.6 41c-3 5.2-9.6 7-14.8 4-2.8-1.6-4.5-4.3-4.9-7.2"/><path d="M32 50c-6 0-11-4.5-11-10.5 0-3.2 1.5-6 3.8-7.8"/><path d="M16.4 41c-3-5.2-1.2-11.8 4-14.8 2.8-1.6 6-1.7 8.7-.6"/><path d="M16.4 23c3-5.2 9.6-7 14.8-4 2.8 1.6 4.5 4.3 4.9 7.2"/></g></svg>`
  },
  {
    id: "claude",
    name: "Claude / Anthropic",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#d97757"/><g stroke="#fff8f0" stroke-width="4.2" stroke-linecap="round"><line x1="32" y1="11" x2="32" y2="53"/><line x1="11" y1="32" x2="53" y2="32"/><line x1="17" y1="17" x2="47" y2="47"/><line x1="47" y1="17" x2="17" y2="47"/><line x1="23" y1="13" x2="41" y2="51"/><line x1="51" y1="23" x2="13" y2="41"/></g><circle cx="32" cy="32" r="5" fill="#fff8f0"/></svg>`
  },
  {
    id: "gemini",
    name: "Gemini",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4285f4"/><stop offset="55%" stop-color="#9b72cb"/><stop offset="100%" stop-color="#d96570"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#0f172a"/><path d="M32 8 C34 24 40 30 56 32 C40 34 34 40 32 56 C30 40 24 34 8 32 C24 30 30 24 32 8 Z" fill="url(#g)"/></svg>`
  },
  {
    id: "grok",
    name: "Grok / xAI",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#09090b"/><circle cx="32" cy="32" r="18" fill="none" stroke="#ffffff" stroke-width="5"/><line x1="14" y1="50" x2="50" y2="14" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/><line x1="44" y1="12" x2="52" y2="20" stroke="#09090b" stroke-width="4"/></svg>`
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#4d6bfe"/><path d="M14 36c0-10 8-18 19-18 8 0 14 4 17 11 3-3 5-5 6-7-1 6-2 10-5 13 0 8-7 14-18 14-11 0-19-5-19-13z" fill="#ffffff"/><circle cx="25" cy="31" r="2.6" fill="#4d6bfe"/><path d="M18 39c4 3 10 3 14 1" fill="none" stroke="#4d6bfe" stroke-width="2.4" stroke-linecap="round"/></svg>`
  },
  {
    id: "llama",
    name: "Meta / Llama",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0668e1"/><path d="M13 38c0-10 5-17 10-17 4.5 0 7.5 4.8 9 9.2 1.5-4.4 4.5-9.2 9-9.2 5 0 10 7 10 17 0 4.5-2.6 7-6 7-4 0-7.2-4.2-13-13.5C26.2 40.8 23 45 19 45c-3.4 0-6-2.5-6-7z" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: "mistral",
    name: "Mistral",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#18181b"/><rect x="12" y="14" width="10" height="7" fill="#ffd800"/><rect x="42" y="14" width="10" height="7" fill="#ffd800"/><rect x="12" y="21" width="18" height="7" fill="#ffaf00"/><rect x="34" y="21" width="18" height="7" fill="#ffaf00"/><rect x="12" y="28" width="40" height="7" fill="#ff8205"/><rect x="12" y="35" width="10" height="7" fill="#fa500f"/><rect x="27" y="35" width="10" height="7" fill="#fa500f"/><rect x="42" y="35" width="10" height="7" fill="#fa500f"/><rect x="10" y="42" width="14" height="7" fill="#e10500"/><rect x="40" y="42" width="14" height="7" fill="#e10500"/></svg>`
  },
  {
    id: "qwen",
    name: "Qwen",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#615ced"/><polygon points="32,10 50,21 50,43 32,54 14,43 14,21" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linejoin="round"/><polygon points="32,18 44,32 32,46 20,32" fill="#ffffff"/><circle cx="32" cy="32" r="5" fill="#615ced"/></svg>`
  },
  {
    id: "perplexity",
    name: "Perplexity",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#123038"/><g fill="none" stroke="#20b8cd" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><line x1="32" y1="11" x2="32" y2="53"/><polygon points="16,22 32,13 48,22 48,42 32,51 16,42"/><polyline points="16,22 32,32 48,22"/><polyline points="16,42 32,32 48,42"/></g></svg>`
  },
  {
    id: "kimi",
    name: "Kimi / Moonshot",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0b1020"/><path d="M39 14a18 18 0 1 0 11 32 14.5 14.5 0 1 1-11-32z" fill="#38bdf8"/><path d="M45 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#facc15"/></svg>`
  },
  {
    id: "cohere",
    name: "Cohere",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#39594d"/><rect x="12" y="16" width="26" height="16" rx="8" fill="#d4e7d2"/><rect x="28" y="34" width="24" height="14" rx="7" fill="#ff7759"/><circle cx="19" cy="41" r="7" fill="#a5d6a7"/></svg>`
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    group: "ai_models",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#ff9d00"/><circle cx="32" cy="31" r="19" fill="#ffd21e" stroke="#1f2937" stroke-width="3"/><circle cx="25" cy="27" r="2.8" fill="#1f2937"/><circle cx="39" cy="27" r="2.8" fill="#1f2937"/><path d="M24 35c2 4 14 4 16 0" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="40" r="5" fill="#ffd21e" stroke="#1f2937" stroke-width="2.6"/><circle cx="48" cy="40" r="5" fill="#ffd21e" stroke="#1f2937" stroke-width="2.6"/></svg>`
  },

  // 2. AI CODING, AGENTS & CREATIVE (10)
  {
    id: "cursor",
    name: "Cursor",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0f172a"/><polygon points="32,10 52,21 32,32 12,21" fill="#e2e8f0"/><polygon points="12,21 32,32 32,54 12,43" fill="#64748b"/><polygon points="52,21 32,32 32,54 52,43" fill="#94a3b8"/><polygon points="32,20 45,27 32,44 26,31" fill="#0f172a"/></svg>`
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1f2328"/><rect x="12" y="21" width="40" height="22" rx="10" fill="none" stroke="#ffffff" stroke-width="4"/><rect x="17" y="26" width="12" height="12" rx="4" fill="#38bdf8"/><rect x="35" y="26" width="12" height="12" rx="4" fill="#38bdf8"/><path d="M22 15h20" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/></svg>`
  },
  {
    id: "windsurf",
    name: "Windsurf",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#071e26"/><path d="M12 42c6-16 14-24 22-24-4 8-2 15 5 15 5 0 9-4 13-11-3 15-11 24-21 24-7 0-12-2-19-4z" fill="#09b6a2"/></svg>`
  },
  {
    id: "ollama",
    name: "Ollama",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/><path d="M21 24l-2-10c4 0 7 4 8 8h10c1-4 4-8 8-8l-2 10c4 3 6 8 6 14 0 9-7 15-17 15s-17-6-17-15c0-6 2-11 6-14z" fill="#ffffff" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round"/><circle cx="25" cy="34" r="2.6" fill="#0f172a"/><circle cx="39" cy="34" r="2.6" fill="#0f172a"/><path d="M28 41c2 2 6 2 8 0" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/></svg>`
  },
  {
    id: "midjourney",
    name: "Midjourney",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0f172a"/><path d="M18 41c8-11 10-20 11-28 7 8 10 17 10 28z" fill="#f8fafc"/><path d="M34 41c5-7 7-13 7-19 5 6 7 12 7 19z" fill="#cbd5e1"/><path d="M12 45h40l-6 7H18z" fill="#38bdf8"/></svg>`
  },
  {
    id: "replit",
    name: "Replit",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1c2333"/><rect x="16" y="12" width="16" height="13" rx="3" fill="#f26207"/><rect x="32" y="25" width="16" height="14" rx="3" fill="#f26207"/><rect x="16" y="39" width="16" height="13" rx="3" fill="#f26207"/></svg>`
  },
  {
    id: "vercel",
    name: "v0 / Vercel",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#000000"/><polygon points="32,14 52,48 12,48" fill="#ffffff"/></svg>`
  },
  {
    id: "devin",
    name: "Devin",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0b1f2a"/><circle cx="32" cy="32" r="17" fill="none" stroke="#14b8a6" stroke-width="5"/><circle cx="32" cy="32" r="7" fill="#5eead4"/><circle cx="46" cy="18" r="4" fill="#2dd4bf"/></svg>`
  },
  {
    id: "suno",
    name: "Suno",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#18181b"/><circle cx="32" cy="32" r="20" fill="none" stroke="#f59e0b" stroke-width="5"/><path d="M18 32a14 14 0 0 1 28 0" fill="none" stroke="#f97316" stroke-width="5"/><circle cx="32" cy="32" r="6" fill="#fbbf24"/></svg>`
  },
  {
    id: "openclaw",
    name: "OpenClaw / Agent",
    group: "ai_coding",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1e1b4b"/><path d="M16 46c4-14 8-24 12-30M30 48c2-15 5-25 8-32M43 44c2-11 4-19 7-25" fill="none" stroke="#f43f5e" stroke-width="5.5" stroke-linecap="round"/></svg>`
  },

  // 3. HARDWARE & CHIPS (6)
  {
    id: "nvidia",
    name: "NVIDIA",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#76b900"/><path d="M12 33c7-11 18-16 30-14 6 1 10 5 11 11-5 9-14 14-24 14-7 0-13-4-17-11z" fill="none" stroke="#ffffff" stroke-width="4.5"/><path d="M21 33c4-6 11-8 18-6 3 1 5 3 6 6-4 4-9 6-15 5-4 0-7-2-9-5z" fill="#ffffff"/></svg>`
  },
  {
    id: "amd",
    name: "AMD",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#ed1c24"/><polygon points="15,15 49,15 49,49 38,38 38,26 26,26" fill="#ffffff"/><polygon points="15,30 26,30 26,38 34,38 34,49 15,49" fill="#ffffff"/></svg>`
  },
  {
    id: "intel",
    name: "Intel",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0071c5"/><rect x="15" y="15" width="34" height="34" rx="6" fill="none" stroke="#ffffff" stroke-width="4"/><circle cx="25" cy="24" r="3" fill="#38bdf8"/><rect x="23" y="30" width="4.5" height="12" rx="1.5" fill="#ffffff"/><path d="M33 42V30h5a5 5 0 0 1 0 12h-5z" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linejoin="round"/></svg>`
  },
  {
    id: "apple",
    name: "Apple Silicon",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#18181b"/><path d="M39 14c-1 4-4 7-8 7 0-4 3-7 8-7z" fill="#e2e8f0"/><path d="M44 25c-4-3-9-2-12 0-3-2-8-3-12 0-6 5-5 16 1 24 3 4 6 5 8 4 2-1 4-1 6 0 2 1 5 0 8-4 2-3 4-6 4-8-5-2-7-8-3-16z" fill="#ffffff"/></svg>`
  },
  {
    id: "arm",
    name: "ARM",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0091bd"/><rect x="18" y="18" width="28" height="28" rx="5" fill="#ffffff"/><rect x="24" y="24" width="16" height="16" rx="3" fill="#0091bd"/><g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"><line x1="25" y1="10" x2="25" y2="17"/><line x1="39" y1="10" x2="39" y2="17"/><line x1="25" y1="47" x2="25" y2="54"/><line x1="39" y1="47" x2="39" y2="54"/><line x1="10" y1="25" x2="17" y2="25"/><line x1="10" y1="39" x2="17" y2="39"/><line x1="47" y1="25" x2="54" y2="25"/><line x1="47" y1="39" x2="54" y2="39"/></g></svg>`
  },
  {
    id: "potato",
    name: "Potato PC",
    group: "hardware",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#fef3c7"/><path d="M16 38c-3-10 2-22 15-24 13-2 22 6 20 18-2 11-9 20-21 19-9-1-12-6-14-13z" fill="#c68b59" stroke="#3f2305" stroke-width="3.4"/><circle cx="26" cy="30" r="2.6" fill="#1f1308"/><circle cx="38" cy="29" r="2.6" fill="#1f1308"/><path d="M25 36v7M39 35v7" stroke="#38bdf8" stroke-width="3.4" stroke-linecap="round"/><path d="M28 40c2-3 6-3 8 0" fill="none" stroke="#1f1308" stroke-width="2.8" stroke-linecap="round"/></svg>`
  }
];

const iconMap = new Map<string, CardIconDef>(CARD_ICONS.map((ic) => [ic.id, ic]));
const imageCache = new Map<string, HTMLImageElement>();

export function getCardIconDataUrl(id: string): string | null {
  const def = iconMap.get(id);
  if (!def) return null;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(def.svg)}`;
}

export function getCardIconImage(token: string): HTMLImageElement | null {
  if (!token) return null;
  let src: string | null = null;
  if (token.startsWith("svg:")) {
    src = getCardIconDataUrl(token.slice(4));
  } else if (token.startsWith("data:image/")) {
    src = token;
  }
  if (!src) return null;

  let img = imageCache.get(token);
  if (!img) {
    img = new Image();
    img.src = src;
    imageCache.set(token, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

// Preload all built-in vector logos immediately so Canvas 60fps & MP4 export are instant!
export function preloadCardIcons(): void {
  for (const ic of CARD_ICONS) {
    const token = `svg:${ic.id}`;
    if (!imageCache.has(token)) {
      const url = getCardIconDataUrl(ic.id);
      if (url) {
        const img = new Image();
        img.src = url;
        imageCache.set(token, img);
      }
    }
  }
}
