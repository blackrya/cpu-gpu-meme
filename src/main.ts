import "./styles/studio.css";
import { buildAiPrompt, LABEL_PRESETS, LANG_LIST, STRINGS } from "./config/i18n";
import { renderSampleToCanvas, SAMPLE_ARTS } from "./config/samples";
import { CARD_ICONS, getCardIconDataUrl, MEME_EMOJIS, preloadCardIcons } from "./data/cardIcons";
import { AudioEngine } from "./engine/AudioEngine";
import {
  loadImageFromFile,
  loadImageFromUrl,
  processFourCustomImages,
  processSingleImage,
  type ImageSource
} from "./engine/ImageProcessor";
import { computeTimeline, getStageDimensions, RaceRenderer } from "./engine/RaceRenderer";
import { exportRaceVideo } from "./engine/VideoExporter";
import type {
  DrawingPattern,
  DrawingTool,
  LangCode,
  LayoutMode,
  PacingPreset,
  ProcessedTiers,
  RaceMode,
  StageTheme,
  StudioConfig,
  SuperGpuEffect
} from "./types";

const EFFECTS_ORDER: SuperGpuEffect[] = [
  "paintball",
  "laser",
  "stamp",
  "vortex",
  "matrix",
  "cuda_wave",
  "supernova",
  "holo"
];

const RACE_MODES_ORDER: RaceMode[] = ["sequential", "parallel", "staggered", "climax_only"];
const TOOLS_ORDER: DrawingTool[] = ["pen", "gantry", "brush", "laser_cnc", "mspaint"];
const PATTERNS_ORDER: DrawingPattern[] = ["strokes", "scanline", "spiral", "tiles", "stipple"];

const LAYOUTS_ORDER: LayoutMode[] = [
  "classic_2x2",
  "strip_1x4",
  "duel_1v1",
  "tier_3",
  "benchmark_hud"
];

const THEMES_ORDER: StageTheme[] = ["cream", "white", "cyber", "blueprint"];
const PACINGS_ORDER: PacingPreset[] = ["fast", "balanced", "classic"];

function detectLang(): LangCode {
  try {
    const saved = localStorage.getItem("cpugpu_lang") as LangCode | null;
    if (saved && STRINGS[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase() as LangCode;
    if (STRINGS[nav]) return nav;
  } catch {}
  return "en";
}

function trackEvent(event: string, meta?: Record<string, unknown>): void {
  try {
    if (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") return;
    void fetch("/api/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, ...meta }),
      keepalive: true
    }).catch(() => {});
  } catch {}
}

function bootstrap(): void {
  preloadCardIcons();
  trackEvent("cpugpu_view");

  const config: StudioConfig = {
    lang: detectLang(),
    uiTheme: "dark",
    title: "CPU vs GPU",
    subtitle: "Draw the duck",
    tierLabels: ["CPU", "High-End CPU", "GPU", "Super GPU"],
    tierIcons: ["", "", "", ""],
    effect: "paintball",
    raceMode: "sequential",
    drawingTool: "pen",
    drawingPattern: "strokes",
    layout: "classic_2x2",
    stageTheme: "cream",
    pacing: "balanced",
    slowMoReplay: true,
    sfxEnabled: true,
    removeBg: true,
    bgTolerance: 36,
    proFourImageMode: false,
    exportQuality: "1080p",
    exportFps: 60
  };

  const audio = new AudioEngine();
  const renderer = new RaceRenderer();

  let activeSampleIdx = 0;
  let primarySource: ImageSource = renderSampleToCanvas(SAMPLE_ARTS[0], 512);
  let proSources: [ImageSource, ImageSource, ImageSource, ImageSource] = [
    primarySource,
    primarySource,
    primarySource,
    primarySource
  ];
  let tiers: ProcessedTiers = processSingleImage(primarySource, config.removeBg, config.bgTolerance, 512);

  let playing = true;
  let timeSec = 0;
  let lastRafMs = performance.now();
  let lightboxIdx = 0;
  let activeProSlot = 0;
  let isExporting = false;
  let exportAbortCtrl: AbortController | null = null;

  const stageCanvas = document.getElementById("stage-canvas") as HTMLCanvasElement;
  const stageCtx = stageCanvas.getContext("2d")!;
  const scrubber = document.getElementById("rng-scrubber") as HTMLInputElement;
  const timecodeEl = document.getElementById("txt-timecode")!;
  const toastEl = document.getElementById("studio-toast")!;
  let toastTimer = 0;

  function showToast(msg: string): void {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.add("hidden"), 2600);
  }

  function resizeStageCanvas(): void {
    const dim = getStageDimensions(config.layout, "720p");
    if (stageCanvas.width !== dim.w || stageCanvas.height !== dim.h) {
      stageCanvas.width = dim.w;
      stageCanvas.height = dim.h;
    }
  }

  function rebuildTiers(): void {
    tiers = config.proFourImageMode
      ? processFourCustomImages(proSources, config.removeBg, config.bgTolerance, 512)
      : processSingleImage(primarySource, config.removeBg, config.bgTolerance, 512);
  }

  function restartRace(): void {
    timeSec = 0;
    playing = true;
    renderer.resetAudioTriggers();
    syncPlayButton();
  }

  function syncPlayButton(): void {
    const s = STRINGS[config.lang];
    const btn = document.getElementById("btn-play-pause");
    if (btn) btn.textContent = playing ? s.btnPause : s.btnPlay;
  }

  function setPrimaryImage(src: ImageSource, subtitleOverride?: string): void {
    primarySource = src;
    if (!config.proFourImageMode) {
      proSources = [src, src, src, src];
    }
    if (subtitleOverride) {
      config.subtitle = subtitleOverride;
      (document.getElementById("inp-subtitle") as HTMLInputElement).value = subtitleOverride;
    }
    rebuildTiers();
    restartRace();
  }

  // --- RENDER DYNAMIC CONTROLS ---
  function renderEffectsGrid(): void {
    const grid = document.getElementById("fx-grid")!;
    const s = STRINGS[config.lang];
    grid.textContent = "";
    EFFECTS_ORDER.forEach((fx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fx-card" + (config.effect === fx ? " active" : "");
      btn.innerHTML = `<strong>${s.effects[fx].name}</strong><small>${s.effects[fx].desc}</small>`;
      btn.addEventListener("click", () => {
        config.effect = fx;
        renderEffectsGrid();
        const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
        timeSec = Math.max(0, tl.climaxStart - 0.15);
        playing = true;
        renderer.resetAudioTriggers();
        syncPlayButton();
      });
      grid.appendChild(btn);
    });
  }

  function renderRaceControls(): void {
    const s = STRINGS[config.lang];
    const rmp = document.getElementById("race-mode-pills")!;
    rmp.textContent = "";
    RACE_MODES_ORDER.forEach((rm) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.raceMode === rm ? " active" : "");
      btn.textContent = s.raceModes[rm];
      btn.addEventListener("click", () => {
        config.raceMode = rm;
        renderRaceControls();
        restartRace();
      });
      rmp.appendChild(btn);
    });

    const tp = document.getElementById("tool-pills")!;
    tp.textContent = "";
    TOOLS_ORDER.forEach((tool) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.drawingTool === tool ? " active" : "");
      btn.textContent = s.drawingTools[tool];
      btn.addEventListener("click", () => {
        config.drawingTool = tool;
        renderRaceControls();
      });
      tp.appendChild(btn);
    });

    const pp = document.getElementById("pattern-pills")!;
    pp.textContent = "";
    PATTERNS_ORDER.forEach((pat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.drawingPattern === pat ? " active" : "");
      btn.textContent = s.drawingPatterns[pat];
      btn.addEventListener("click", () => {
        config.drawingPattern = pat;
        renderRaceControls();
      });
      pp.appendChild(btn);
    });
  }

  function renderLayoutAndThemePills(): void {
    const s = STRINGS[config.lang];
    const lp = document.getElementById("layout-pills")!;
    lp.textContent = "";
    LAYOUTS_ORDER.forEach((l) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.layout === l ? " active" : "");
      btn.textContent = s.layouts[l];
      btn.addEventListener("click", () => {
        config.layout = l;
        resizeStageCanvas();
        renderLayoutAndThemePills();
        restartRace();
      });
      lp.appendChild(btn);
    });

    const tp = document.getElementById("theme-pills")!;
    tp.textContent = "";
    THEMES_ORDER.forEach((th) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.stageTheme === th ? " active" : "");
      btn.textContent = s.themes[th];
      btn.addEventListener("click", () => {
        config.stageTheme = th;
        renderLayoutAndThemePills();
      });
      tp.appendChild(btn);
    });

    const pp = document.getElementById("pacing-pills")!;
    pp.textContent = "";
    PACINGS_ORDER.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-pill" + (config.pacing === p ? " active" : "");
      btn.textContent = s.pacings[p];
      btn.addEventListener("click", () => {
        config.pacing = p;
        renderLayoutAndThemePills();
        restartRace();
      });
      pp.appendChild(btn);
    });
  }

  function renderSamplesGallery(): void {
    const grid = document.getElementById("samples-grid")!;
    grid.textContent = "";
    SAMPLE_ARTS.forEach((art, idx) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "sample-tile" + (activeSampleIdx === idx ? " active" : "");
      tile.title = art.name[config.lang];
      const thumb = renderSampleToCanvas(art, 128);
      tile.appendChild(thumb);
      tile.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(tile);
    });
  }

  // --- LIGHTBOX GALLERY ---
  const lbModal = document.getElementById("lightbox-modal")!;
  const lbCanvas = document.getElementById("lb-canvas") as HTMLCanvasElement;
  const lbCtx = lbCanvas.getContext("2d")!;

  function renderLightbox(): void {
    const art = SAMPLE_ARTS[lightboxIdx];
    lbCtx.clearRect(0, 0, lbCanvas.width, lbCanvas.height);
    art.draw(lbCtx, lbCanvas.width);
    document.getElementById("lb-tag")!.textContent = art.tag;
    document.getElementById("lb-title")!.textContent = art.name[config.lang];
    document.getElementById("lb-sub")!.textContent = art.subtitle[config.lang];
    document.getElementById("lb-use")!.textContent = STRINGS[config.lang].btnUseSample;
  }

  function openLightbox(idx: number): void {
    lightboxIdx = (idx + SAMPLE_ARTS.length) % SAMPLE_ARTS.length;
    renderLightbox();
    lbModal.classList.remove("hidden");
  }

  function closeLightbox(): void {
    lbModal.classList.add("hidden");
  }

  // --- I18N SYNC ---
  function applyI18n(): void {
    const s = STRINGS[config.lang];
    document.documentElement.lang = config.lang;
    const setText = (id: string, val: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText("txt-brand-sub", s.brandSub);
    setText("txt-header-export", s.btnExportVideo);
    setText("tab-lbl-image", s.tabImage);
    setText("tab-lbl-effects", s.tabEffects);
    setText("tab-lbl-layout", s.tabLayout);
    setText("tab-lbl-export", s.tabExport);
    setText("txt-drop-title", s.dropTitle);
    setText("txt-drop-sub", s.dropSub);
    setText("btn-choose-file", s.btnUpload);
    setText("btn-load-url", s.btnLoadUrl);
    setText("txt-remove-bg", s.removeBgLbl);
    setText("txt-tol-lbl", s.toleranceLbl);
    setText("txt-pro-mode", s.proModeLbl);
    setText("txt-pro-hint", s.proModeHint);
    setText("txt-samples-heading", s.samplesHeading);
    setText("txt-prompt-heading", s.promptHeading);
    setText("btn-copy-prompt", s.btnCopyPrompt);
    setText("txt-fx-heading", s.fxHeading);
    setText("txt-race-mode-heading", s.raceModeHeading);
    setText("txt-tool-heading", s.toolHeading);
    setText("txt-pattern-heading", s.patternHeading);
    setText("btn-random-fx", s.btnRandomFx);
    setText("txt-slowmo-lbl", s.slowMoLbl);
    setText("txt-sfx-lbl", s.sfxLbl);
    setText("txt-layout-heading", s.layoutHeading);
    setText("txt-theme-heading", s.themeHeading);
    setText("txt-pacing-heading", s.pacingHeading);
    setText("txt-text-heading", s.textHeading);
    setText("txt-title-lbl", s.titleLbl);
    setText("txt-sub-lbl", s.subtitleLbl);
    setText("txt-preset-lbl", s.tierPresetLbl);
    setText("txt-export-heading", s.exportHeading);
    setText("txt-qual-lbl", s.qualityLbl);
    setText("txt-fps-lbl", s.fpsLbl);
    setText("btn-export-main", s.btnExportVideo);
    setText("txt-export-hint", s.exportHint);
    setText("btn-restart", s.btnRestart);
    setText("btn-jump-climax", s.btnClimax);
    setText("txt-icon-picker-title", s.iconPickerTitle);
    setText("btn-icon-none", s.iconNone);
    setText("btn-upload-mini-icon", s.iconUpload);
    setText("btn-cancel-export", s.btnCancelExport);

    (document.getElementById("input-img-url") as HTMLInputElement).placeholder = s.pastePlaceholder;
    (document.getElementById("input-prompt-subject") as HTMLInputElement).placeholder = s.promptSubjectPh;
    (document.getElementById("inp-custom-icon") as HTMLInputElement).placeholder = s.iconCustomPh;

    syncPlayButton();
    syncLangPickerUi();
    renderEffectsGrid();
    renderRaceControls();
    renderLayoutAndThemePills();
    renderSamplesGallery();
  }

  // --- CUSTOM LANGUAGE PICKER ---
  const langPicker = document.getElementById("lang-picker")!;
  const btnLang = document.getElementById("btn-lang")!;
  const langFlagEl = document.getElementById("lang-flag")!;
  const langLabelEl = document.getElementById("lang-label")!;
  const langMenu = document.getElementById("lang-menu")!;

  function syncLangPickerUi(): void {
    const cur = LANG_LIST.find((x) => x.code === config.lang) || LANG_LIST[0];
    langFlagEl.textContent = cur.flag;
    langLabelEl.textContent = cur.label;
    langMenu.textContent = "";
    LANG_LIST.forEach((l) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "lang-option" + (l.code === config.lang ? " active" : "");
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", String(l.code === config.lang));
      opt.innerHTML = `<span class="lang-flag">${l.flag}</span><span>${l.label}</span>`;
      opt.addEventListener("click", () => {
        config.lang = l.code;
        try {
          localStorage.setItem("cpugpu_lang", config.lang);
        } catch {}
        if (activeSampleIdx >= 0) {
          config.subtitle = SAMPLE_ARTS[activeSampleIdx].subtitle[config.lang];
          (document.getElementById("inp-subtitle") as HTMLInputElement).value = config.subtitle;
        }
        langMenu.classList.add("hidden");
        btnLang.setAttribute("aria-expanded", "false");
        applyI18n();
      });
      langMenu.appendChild(opt);
    });
  }

  btnLang.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = langMenu.classList.toggle("hidden");
    btnLang.setAttribute("aria-expanded", String(!isHidden));
  });
  document.addEventListener("click", (e) => {
    if (!langPicker.contains(e.target as Node)) {
      langMenu.classList.add("hidden");
      btnLang.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("btn-theme-toggle")?.addEventListener("click", () => {
    config.uiTheme = config.uiTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", config.uiTheme);
  });

  // Sidebar Tabs
  document.querySelectorAll<HTMLButtonElement>(".wb-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      document.querySelectorAll(".wb-tab").forEach((b) => b.classList.toggle("active", b === tab));
      document.querySelectorAll<HTMLElement>(".tab-panel").forEach((p) => {
        p.classList.toggle("active", p.dataset.panel === target);
      });
    });
  });

  // File Upload & Drag-and-Drop
  const dropzone = document.getElementById("dropzone")!;
  const fileInput = document.getElementById("file-input") as HTMLInputElement;
  const openPicker = () => fileInput.click();
  dropzone.addEventListener("click", openPicker);
  document.getElementById("btn-choose-file")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openPicker();
  });

  const handleFile = async (file: File) => {
    try {
      const img = await loadImageFromFile(file);
      activeSampleIdx = -1;
      setPrimaryImage(img);
      renderSamplesGallery();
    } catch {
      showToast(STRINGS[config.lang].toastUrlErr);
    }
  };

  fileInput.addEventListener("change", () => {
    const f = fileInput.files?.[0];
    if (f) void handleFile(f);
    fileInput.value = "";
  });

  ["dragenter", "dragover"].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.add("drag-over");
    });
  });
  ["dragleave", "drop"].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.remove("drag-over");
    });
  });
  dropzone.addEventListener("drop", (e) => {
    const f = e.dataTransfer?.files?.[0];
    if (f) void handleFile(f);
  });

  // Global Clipboard Paste (Image bitmap OR URL!)
  window.addEventListener("paste", async (e) => {
    if (isExporting) return;
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const it of Array.from(items)) {
      if (it.type.startsWith("image/")) {
        const blob = it.getAsFile();
        if (blob) {
          e.preventDefault();
          const img = await loadImageFromFile(blob);
          activeSampleIdx = -1;
          setPrimaryImage(img);
          renderSamplesGallery();
          showToast(STRINGS[config.lang].toastPasted);
          return;
        }
      }
    }
  });

  // URL Loader
  const urlInput = document.getElementById("input-img-url") as HTMLInputElement;
  const triggerLoadUrl = async () => {
    const val = urlInput.value.trim();
    if (!val) return;
    try {
      const img = await loadImageFromUrl(val);
      activeSampleIdx = -1;
      setPrimaryImage(img);
      renderSamplesGallery();
      urlInput.value = "";
    } catch {
      showToast(STRINGS[config.lang].toastUrlErr);
    }
  };
  document.getElementById("btn-load-url")?.addEventListener("click", () => void triggerLoadUrl());
  urlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") void triggerLoadUrl();
  });

  // BG Removal & Tolerance
  const chkRemoveBg = document.getElementById("chk-remove-bg") as HTMLInputElement;
  const rngTol = document.getElementById("rng-bg-tol") as HTMLInputElement;
  const valTol = document.getElementById("val-bg-tol")!;
  chkRemoveBg.addEventListener("change", () => {
    config.removeBg = chkRemoveBg.checked;
    rebuildTiers();
  });
  rngTol.addEventListener("input", () => {
    config.bgTolerance = Number(rngTol.value);
    valTol.textContent = rngTol.value;
    rebuildTiers();
  });

  // Pro 4-Image Mode
  const chkPro = document.getElementById("chk-pro-mode") as HTMLInputElement;
  const proSlotsWrap = document.getElementById("pro-slots")!;
  const proFile = document.getElementById("pro-slot-file") as HTMLInputElement;
  chkPro.addEventListener("change", () => {
    config.proFourImageMode = chkPro.checked;
    proSlotsWrap.classList.toggle("hidden", !config.proFourImageMode);
    rebuildTiers();
  });
  document.querySelectorAll<HTMLButtonElement>(".pro-slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProSlot = Number(btn.dataset.slot || 0);
      proFile.click();
    });
  });
  proFile.addEventListener("change", async () => {
    const f = proFile.files?.[0];
    if (!f) return;
    try {
      const img = await loadImageFromFile(f);
      proSources[activeProSlot] = img;
      document.querySelector(`.pro-slot-btn[data-slot="${activeProSlot}"]`)?.classList.add("loaded");
      rebuildTiers();
    } catch {}
    proFile.value = "";
  });

  // Lightbox Events
  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  lbModal.addEventListener("click", (e) => {
    if (e.target === lbModal) closeLightbox();
  });
  document.getElementById("lb-prev")?.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx - 1 + SAMPLE_ARTS.length) % SAMPLE_ARTS.length;
    renderLightbox();
  });
  document.getElementById("lb-next")?.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx + 1) % SAMPLE_ARTS.length;
    renderLightbox();
  });
  document.getElementById("lb-use")?.addEventListener("click", () => {
    activeSampleIdx = lightboxIdx;
    const art = SAMPLE_ARTS[activeSampleIdx];
    setPrimaryImage(renderSampleToCanvas(art, 512), art.subtitle[config.lang]);
    renderSamplesGallery();
    closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (lbModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") {
      lightboxIdx = (lightboxIdx - 1 + SAMPLE_ARTS.length) % SAMPLE_ARTS.length;
      renderLightbox();
    } else if (e.key === "ArrowRight") {
      lightboxIdx = (lightboxIdx + 1) % SAMPLE_ARTS.length;
      renderLightbox();
    }
  });

  // AI Prompt Generator
  document.getElementById("btn-copy-prompt")?.addEventListener("click", async () => {
    const subj = (document.getElementById("input-prompt-subject") as HTMLInputElement).value;
    const style = (document.getElementById("sel-prompt-style") as HTMLSelectElement).value;
    const prompt = buildAiPrompt(subj, style);
    try {
      await navigator.clipboard.writeText(prompt);
      showToast(STRINGS[config.lang].promptCopied);
    } catch {
      showToast(prompt);
    }
  });

  // Effects Controls
  document.getElementById("btn-random-fx")?.addEventListener("click", () => {
    const pool = EFFECTS_ORDER.filter((x) => x !== config.effect);
    config.effect = pool[Math.floor(Math.random() * pool.length)];
    renderEffectsGrid();
    const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
    timeSec = Math.max(0, tl.climaxStart - 0.15);
    playing = true;
    renderer.resetAudioTriggers();
    syncPlayButton();
  });
  (document.getElementById("chk-slowmo") as HTMLInputElement).addEventListener("change", (e) => {
    config.slowMoReplay = (e.target as HTMLInputElement).checked;
  });
  (document.getElementById("chk-sfx") as HTMLInputElement).addEventListener("change", (e) => {
    config.sfxEnabled = (e.target as HTMLInputElement).checked;
    audio.setEnabled(config.sfxEnabled);
  });

  // Titles, Tier Labels & 30+ Vector AI/Chip Icon Picker
  function syncTierIconButtons(): void {
    document.querySelectorAll<HTMLButtonElement>(".tier-icon-btn").forEach((btn) => {
      const idx = Number(btn.dataset.tier || 0);
      const token = (config.tierIcons[idx] || "").trim();
      btn.textContent = "";
      btn.classList.toggle("has-icon", Boolean(token));
      if (!token) {
        btn.textContent = "+";
      } else if (token.startsWith("svg:")) {
        const url = getCardIconDataUrl(token.slice(4));
        if (url) {
          const img = document.createElement("img");
          img.src = url;
          img.alt = token.slice(4);
          btn.appendChild(img);
        } else {
          btn.textContent = "+";
        }
      } else if (token.startsWith("data:image/")) {
        const img = document.createElement("img");
        img.src = token;
        img.alt = "custom";
        btn.appendChild(img);
      } else {
        btn.textContent = token;
      }
    });
  }

  let activeIconTier = 0;
  const iconPopover = document.getElementById("icon-picker-popover")!;
  const iconGroupsEl = document.getElementById("icon-groups")!;
  const inpCustomIcon = document.getElementById("inp-custom-icon") as HTMLInputElement;
  const inpUploadMini = document.getElementById("inp-upload-mini-icon") as HTMLInputElement;

  function renderIconGroups(): void {
    iconGroupsEl.textContent = "";
    const sections: { id: "ai_models" | "ai_coding" | "hardware"; title: string }[] = [
      { id: "ai_models", title: "AI Models (12)" },
      { id: "ai_coding", title: "AI Coding, Agents & Creative (10)" },
      { id: "hardware", title: "Hardware & Chips (6)" }
    ];

    sections.forEach((sec) => {
      const wrap = document.createElement("div");
      const lbl = document.createElement("div");
      lbl.className = "icon-group-lbl";
      lbl.textContent = sec.title;
      const grid = document.createElement("div");
      grid.className = "icon-chip-grid";

      CARD_ICONS.filter((c) => c.group === sec.id).forEach((ic) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "icon-chip";
        chip.title = ic.name;
        const img = document.createElement("img");
        img.src = getCardIconDataUrl(ic.id) || "";
        img.alt = ic.name;
        chip.appendChild(img);
        chip.addEventListener("click", () => {
          config.tierIcons[activeIconTier] = `svg:${ic.id}`;
          syncTierIconButtons();
          iconPopover.classList.add("hidden");
        });
        grid.appendChild(chip);
      });
      wrap.appendChild(lbl);
      wrap.appendChild(grid);
      iconGroupsEl.appendChild(wrap);
    });

    // Meme & Human Emojis
    const mWrap = document.createElement("div");
    const mLbl = document.createElement("div");
    mLbl.className = "icon-group-lbl";
    mLbl.textContent = "Meme & Human Emoji (14)";
    const mGrid = document.createElement("div");
    mGrid.className = "icon-chip-grid";
    MEME_EMOJIS.forEach((emoji) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "icon-chip";
      chip.textContent = emoji;
      chip.addEventListener("click", () => {
        config.tierIcons[activeIconTier] = emoji;
        syncTierIconButtons();
        iconPopover.classList.add("hidden");
      });
      mGrid.appendChild(chip);
    });
    mWrap.appendChild(mLbl);
    mWrap.appendChild(mGrid);
    iconGroupsEl.appendChild(mWrap);
  }
  renderIconGroups();

  document.querySelectorAll<HTMLButtonElement>(".tier-icon-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeIconTier = Number(btn.dataset.tier || 0);
      const cur = config.tierIcons[activeIconTier] || "";
      inpCustomIcon.value = cur.startsWith("svg:") || cur.startsWith("data:") ? "" : cur;
      iconPopover.classList.remove("hidden");
    });
  });
  document.getElementById("btn-icon-none")?.addEventListener("click", () => {
    config.tierIcons[activeIconTier] = "";
    syncTierIconButtons();
    iconPopover.classList.add("hidden");
  });
  document.getElementById("btn-icon-close")?.addEventListener("click", () => {
    iconPopover.classList.add("hidden");
  });
  iconPopover.addEventListener("click", (e) => {
    if (e.target === iconPopover) iconPopover.classList.add("hidden");
  });
  document.getElementById("btn-apply-custom-icon")?.addEventListener("click", () => {
    config.tierIcons[activeIconTier] = inpCustomIcon.value.trim();
    syncTierIconButtons();
    iconPopover.classList.add("hidden");
  });
  document.getElementById("btn-upload-mini-icon")?.addEventListener("click", () => {
    inpUploadMini.click();
  });
  inpUploadMini.addEventListener("change", () => {
    const f = inpUploadMini.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        config.tierIcons[activeIconTier] = reader.result;
        syncTierIconButtons();
        iconPopover.classList.add("hidden");
      }
    };
    reader.readAsDataURL(f);
    inpUploadMini.value = "";
  });

  const selPreset = document.getElementById("sel-label-preset") as HTMLSelectElement;
  LABEL_PRESETS.forEach((pr) => {
    const o = document.createElement("option");
    o.value = pr.id;
    o.textContent = pr.name;
    selPreset.appendChild(o);
  });
  selPreset.addEventListener("change", () => {
    const pr = LABEL_PRESETS.find((x) => x.id === selPreset.value);
    if (!pr) return;
    config.title = pr.title;
    (document.getElementById("inp-title") as HTMLInputElement).value = pr.title;
    config.tierLabels = [...pr.labels] as [string, string, string, string];
    config.tierIcons = [...pr.icons] as [string, string, string, string];
    for (let i = 0; i < 4; i++) {
      (document.getElementById(`inp-tier-${i}`) as HTMLInputElement).value = config.tierLabels[i];
    }
    syncTierIconButtons();
  });
  syncTierIconButtons();
  (document.getElementById("inp-title") as HTMLInputElement).addEventListener("input", (e) => {
    config.title = (e.target as HTMLInputElement).value;
  });
  (document.getElementById("inp-subtitle") as HTMLInputElement).addEventListener("input", (e) => {
    config.subtitle = (e.target as HTMLInputElement).value;
  });
  for (let i = 0; i < 4; i++) {
    (document.getElementById(`inp-tier-${i}`) as HTMLInputElement).addEventListener("input", (e) => {
      config.tierLabels[i] = (e.target as HTMLInputElement).value;
    });
  }

  // Transport Controls
  document.getElementById("btn-play-pause")?.addEventListener("click", () => {
    audio.ensureContext();
    playing = !playing;
    syncPlayButton();
  });
  document.getElementById("btn-restart")?.addEventListener("click", () => {
    audio.ensureContext();
    restartRace();
  });
  document.getElementById("btn-jump-climax")?.addEventListener("click", () => {
    audio.ensureContext();
    const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
    timeSec = Math.max(0, tl.climaxStart - 0.15);
    playing = true;
    renderer.resetAudioTriggers();
    syncPlayButton();
  });
  scrubber.addEventListener("input", () => {
    const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);
    timeSec = (Number(scrubber.value) / 1000) * tl.totalDuration;
    renderer.resetAudioTriggers();
  });

  // Export MP4 / WebM (with full UI lock + Cancel support!)
  const appShell = document.getElementById("app")!;
  const btnHeaderExport = document.getElementById("btn-header-export") as HTMLButtonElement;
  const txtHeaderExport = document.getElementById("txt-header-export")!;
  const btnExportMain = document.getElementById("btn-export-main") as HTMLButtonElement;
  const btnCancelExport = document.getElementById("btn-cancel-export") as HTMLButtonElement;

  function setExportLock(locked: boolean, pct = 0): void {
    const s = STRINGS[config.lang];
    appShell.classList.toggle("is-exporting", locked);

    const disableIds = [
      "btn-header-export",
      "btn-export-main",
      "sel-quality",
      "sel-fps",
      "btn-lang",
      "btn-theme-toggle",
      "btn-play-pause",
      "btn-restart",
      "btn-jump-climax",
      "rng-scrubber"
    ];
    disableIds.forEach((id) => {
      const el = document.getElementById(id) as HTMLButtonElement | HTMLSelectElement | HTMLInputElement | null;
      if (el) el.disabled = locked;
    });
    document.querySelectorAll<HTMLButtonElement>(".wb-tab").forEach((b) => {
      b.disabled = locked;
    });

    if (locked) {
      const base = s.exportingMsg.replace(/\.+$/, "");
      const label = `⏳ ${base} ${pct}%...`;
      txtHeaderExport.textContent = label;
      btnExportMain.textContent = label;
    } else {
      txtHeaderExport.textContent = s.btnExportVideo;
      btnExportMain.textContent = s.btnExportVideo;
    }
  }

  btnCancelExport?.addEventListener("click", () => {
    if (isExporting && exportAbortCtrl) {
      exportAbortCtrl.abort();
    }
  });

  const runExport = async () => {
    if (isExporting) return;
    isExporting = true;
    exportAbortCtrl = new AbortController();
    audio.ensureContext();
    const progWrap = document.getElementById("export-progress-wrap")!;
    const barFill = document.getElementById("exp-bar-fill")!;
    const statusEl = document.getElementById("exp-status")!;
    barFill.style.width = "0%";
    statusEl.textContent = "0%";
    progWrap.classList.remove("hidden");
    setExportLock(true, 0);

    config.exportQuality = (document.getElementById("sel-quality") as HTMLSelectElement).value as "720p" | "1080p";
    config.exportFps = Number((document.getElementById("sel-fps") as HTMLSelectElement).value) as 30 | 60;

    try {
      const res = await exportRaceVideo(
        config,
        tiers,
        audio,
        (pct) => {
          barFill.style.width = `${pct}%`;
          statusEl.textContent = `${pct}%`;
          setExportLock(true, pct);
        },
        exportAbortCtrl.signal
      );
      const url = URL.createObjectURL(res.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.filename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      trackEvent("cpugpu_export", {
        effect: config.effect,
        layout: config.layout,
        quality: config.exportQuality,
        fps: config.exportFps
      });
      showToast(STRINGS[config.lang].exportDoneMsg);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === "AbortError";
      showToast(isAbort ? STRINGS[config.lang].exportCancelledMsg : String(err));
    } finally {
      isExporting = false;
      exportAbortCtrl = null;
      setExportLock(false);
      window.setTimeout(() => {
        if (!isExporting) progWrap.classList.add("hidden");
      }, 1000);
    }
  };

  btnExportMain?.addEventListener("click", () => void runExport());
  btnHeaderExport?.addEventListener("click", () => {
    if (isExporting) return;
    document.querySelector<HTMLButtonElement>('.wb-tab[data-tab="export"]')?.click();
    void runExport();
  });

  // Init & 60fps Main Preview Loop
  resizeStageCanvas();
  applyI18n();

  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastRafMs) / 1000));
    lastRafMs = now;
    const tl = computeTimeline(config.pacing, config.slowMoReplay, config.layout, config.raceMode);

    if (playing) {
      timeSec += dt;
      if (timeSec >= tl.totalDuration) {
        timeSec = 0;
        renderer.resetAudioTriggers();
      }
    }

    renderer.renderFrame(
      stageCtx,
      stageCanvas.width,
      stageCanvas.height,
      timeSec,
      config,
      tiers,
      playing
        ? {
            onWorkTick: (tier) => audio.playWorkTick(tier),
            onClimax: () => audio.playClimax(config.effect),
            onReplayWhoosh: () => audio.playReplayWhoosh()
          }
        : undefined
    );

    scrubber.value = String(Math.round((timeSec / Math.max(0.1, tl.totalDuration)) * 1000));
    timecodeEl.textContent = `${timeSec.toFixed(1)}s / ${tl.totalDuration.toFixed(1)}s`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

bootstrap();
