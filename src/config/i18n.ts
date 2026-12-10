import type { DrawingPattern, DrawingTool, LangCode, LayoutMode, PacingPreset, RaceMode, StageTheme, SuperGpuEffect } from "../types";

export const LANG_LIST: { code: LangCode; flag: string; label: string; short: string }[] = [
  { code: "en", flag: "🇺🇸", label: "English", short: "EN" },
  { code: "vi", flag: "🇻🇳", label: "Tiếng Việt", short: "VI" },
  { code: "ja", flag: "🇯🇵", label: "日本語", short: "JA" },
  { code: "zh", flag: "🇨🇳", label: "中文", short: "ZH" },
  { code: "ko", flag: "🇰🇷", label: "한국어", short: "KO" }
];

export const LABEL_PRESETS: {
  id: string;
  name: string;
  title: string;
  labels: [string, string, string, string];
  icons: [string, string, string, string];
}[] = [
  {
    id: "classic",
    name: "Classic Hardware",
    title: "CPU vs GPU",
    labels: ["CPU", "High-End CPU", "GPU", "Super GPU"],
    icons: ["", "", "", ""]
  },
  {
    id: "ai_model_wars",
    name: "AI Model Wars",
    title: "AI vs AI",
    labels: ["ChatGPT", "Gemini", "Grok", "Claude"],
    icons: ["svg:openai", "svg:gemini", "svg:grok", "svg:claude"]
  },
  {
    id: "oss_ai",
    name: "Open-Source AI",
    title: "OSS vs AI",
    labels: ["Ollama", "Llama", "Qwen", "DeepSeek"],
    icons: ["svg:ollama", "svg:llama", "svg:qwen", "svg:deepseek"]
  },
  {
    id: "ai_coding_wars",
    name: "AI Coding Wars",
    title: "IDE vs AI",
    labels: ["Copilot", "Windsurf", "Cursor", "Claude"],
    icons: ["svg:copilot", "svg:windsurf", "svg:cursor", "svg:claude"]
  },
  {
    id: "chip_wars",
    name: "Chip Wars",
    title: "CPU vs GPU",
    labels: ["Intel", "AMD", "Apple", "NVIDIA"],
    icons: ["svg:intel", "svg:amd", "svg:apple", "svg:nvidia"]
  },
  {
    id: "human_vs_ai",
    name: "Human vs AI",
    title: "HUMAN vs AI",
    labels: ["Me", "Artist", "ChatGPT", "Claude"],
    icons: ["🖍️", "🎨", "svg:openai", "svg:claude"]
  }
];

export interface UiStrings {
  brandSub: string;
  tabImage: string;
  tabEffects: string;
  tabLayout: string;
  tabExport: string;
  dropTitle: string;
  dropSub: string;
  btnUpload: string;
  pastePlaceholder: string;
  btnLoadUrl: string;
  removeBgLbl: string;
  toleranceLbl: string;
  proModeLbl: string;
  proModeHint: string;
  samplesHeading: string;
  btnUseSample: string;
  promptHeading: string;
  promptSubjectPh: string;
  btnCopyPrompt: string;
  promptCopied: string;
  fxHeading: string;
  raceModeHeading: string;
  toolHeading: string;
  patternHeading: string;
  btnRandomFx: string;
  slowMoLbl: string;
  sfxLbl: string;
  layoutHeading: string;
  themeHeading: string;
  pacingHeading: string;
  textHeading: string;
  titleLbl: string;
  subtitleLbl: string;
  tierPresetLbl: string;
  exportHeading: string;
  qualityLbl: string;
  fpsLbl: string;
  btnExportVideo: string;
  exportingMsg: string;
  exportDoneMsg: string;
  exportHint: string;
  btnPlay: string;
  btnPause: string;
  btnRestart: string;
  btnClimax: string;
  effects: Record<SuperGpuEffect, { name: string; desc: string }>;
  raceModes: Record<RaceMode, string>;
  drawingTools: Record<DrawingTool, string>;
  drawingPatterns: Record<DrawingPattern, string>;
  layouts: Record<LayoutMode, string>;
  themes: Record<StageTheme, string>;
  pacings: Record<PacingPreset, string>;
  toastPasted: string;
  toastUrlErr: string;
  iconPickerTitle: string;
  iconNone: string;
  iconCustomPh: string;
  iconUpload: string;
  btnCancelExport: string;
  exportCancelledMsg: string;
}

export const STRINGS: Record<LangCode, UiStrings> = {
  en: {
    brandSub: "Hardware Race Video Studio",
    tabImage: "Image",
    tabEffects: "Super GPU",
    tabLayout: "Layout",
    tabExport: "Export",
    dropTitle: "Drop image here or Cmd/Ctrl+V",
    dropSub: "PNG, JPG, WebP, SVG · 100% local in browser",
    btnUpload: "Choose File",
    pastePlaceholder: "Paste image URL or press Cmd/Ctrl+V...",
    btnLoadUrl: "Load",
    removeBgLbl: "Auto Remove Solid Background",
    toleranceLbl: "Tolerance",
    proModeLbl: "Pro 4-Image Mode (separate image per tier)",
    proModeHint: "Drop or pick 4 custom images for each hardware panel.",
    samplesHeading: "Built-in HD Gallery (click to preview)",
    btnUseSample: "Use This Image",
    promptHeading: "AI Image Prompt Generator",
    promptSubjectPh: "e.g. cute astronaut cat holding coffee...",
    btnCopyPrompt: "Copy Prompt",
    promptCopied: "Prompt copied! Paste into your AI generator, then Cmd+V the image back here.",
    fxHeading: "Super GPU Climax Move",
    raceModeHeading: "Race Mode",
    toolHeading: "Drawing Tool",
    patternHeading: "Drawing Pattern",
    btnRandomFx: "Randomize",
    slowMoLbl: "Slow-Mo Replay Climax",
    sfxLbl: "Procedural Foley SFX",
    layoutHeading: "Video Layout",
    themeHeading: "Paper & Stage Theme",
    pacingHeading: "Race Pacing",
    textHeading: "Titles & Tier Labels",
    titleLbl: "Top Title",
    subtitleLbl: "Subtitle",
    tierPresetLbl: "Label Preset",
    exportHeading: "Export 60fps Video",
    qualityLbl: "Resolution",
    fpsLbl: "Frame Rate",
    btnExportVideo: "Export Video (MP4)",
    exportingMsg: "Rendering video...",
    exportDoneMsg: "Video downloaded!",
    exportHint: "H.264 MP4 via WebCodecs (automatic WebM fallback) with procedural SFX.",
    btnPlay: "Play",
    btnPause: "Pause",
    btnRestart: "Restart",
    btnClimax: "Super GPU!",
    effects: {
      paintball: { name: "Paintball Gatling", desc: "3D board tilt + 10,000-barrel GPU color blast" },
      laser: { name: "Hyper Laser Sweep", desc: "Blazing plasma beam burns in HD color in 0.35s" },
      stamp: { name: "Titan Stamp Slam", desc: "Giant metal SUPER GPU stamp slams with screen shake" },
      vortex: { name: "Quantum Vortex Snap", desc: "6,000 color particles swirl & snap into crisp pixels" },
      matrix: { name: "Tensor Matrix Rain", desc: "High-speed cyber code rain crystallizes the artwork" },
      cuda_wave: { name: "CUDA Core Tile Wave", desc: "256 mini 3D tiles flip in a diagonal wave" },
      supernova: { name: "Supernova Cannon", desc: "4 corner cannons fire pixel confetti into center flash" },
      holo: { name: "Holo 3D Printer", desc: "Cyan hologram wireframe scans & solidifies bottom-up" }
    },
    raceModes: {
      sequential: "Sequential (Classic)",
      parallel: "Parallel Race",
      staggered: "Staggered Cascade",
      climax_only: "Super GPU Only"
    },
    drawingTools: {
      pen: "Hand Sketch Pen",
      gantry: "X-Y Plotter Arm",
      brush: "Ink Paintbrush",
      laser_cnc: "CNC Laser Beam",
      mspaint: "MS Paint 98 Cursor"
    },
    drawingPatterns: {
      strokes: "Hand-Drawn Strokes",
      scanline: "X-Y Scanline",
      spiral: "Center Spiral",
      tiles: "Multi-Core Tiles",
      stipple: "Stipple Dots"
    },
    layouts: {
      classic_2x2: "Classic 2×2 (9:16)",
      strip_1x4: "Widescreen 1×4 (16:9)",
      duel_1v1: "1v1 Fast Duel (9:16)",
      tier_3: "3-Tier Escalation (9:16)",
      benchmark_hud: "Benchmark Pro HUD (9:16)"
    },
    themes: {
      cream: "Warm Cream Paper",
      white: "Studio Clean White",
      cyber: "Cyber Dark Neon",
      blueprint: "Blueprint Grid"
    },
    pacings: {
      fast: "Fast Viral (~12s)",
      balanced: "Balanced (~20s)",
      classic: "Full Classic (~30s)"
    },
    toastPasted: "Image loaded from clipboard!",
    toastUrlErr: "Could not load image from URL.",
    iconPickerTitle: "Card Icon",
    iconNone: "None",
    iconCustomPh: "Custom emoji...",
    iconUpload: "Upload",
    btnCancelExport: "Cancel",
    exportCancelledMsg: "Export cancelled."
  },
  vi: {
    brandSub: "Studio Video Đua Phần Cứng",
    tabImage: "Ảnh",
    tabEffects: "Super GPU",
    tabLayout: "Bố cục",
    tabExport: "Xuất",
    dropTitle: "Kéo thả ảnh vào đây hoặc dán Cmd/Ctrl+V",
    dropSub: "PNG, JPG, WebP, SVG · Xử lý 100% trên trình duyệt",
    btnUpload: "Chọn file ảnh",
    pastePlaceholder: "Dán link ảnh hoặc bấm Cmd/Ctrl+V...",
    btnLoadUrl: "Tải",
    removeBgLbl: "Tự động tách nền đơn sắc",
    toleranceLbl: "Độ nhạy",
    proModeLbl: "Chế độ Pro: 4 ảnh riêng cho 4 ô",
    proModeHint: "Chọn 4 ảnh khác nhau để chế meme so sánh 4 cấp độ.",
    samplesHeading: "Kho ảnh mẫu HD (bấm để phóng to)",
    btnUseSample: "Dùng ảnh này",
    promptHeading: "Tạo Prompt cho AI Agent",
    promptSubjectPh: "vd: chú mèo phi hành gia cầm ly cà phê...",
    btnCopyPrompt: "Sao chép Prompt",
    promptCopied: "Đã copy Prompt! Dán qua AI sinh ảnh rồi Cmd+V ảnh thẳng lại đây nhé.",
    fxHeading: "Chiêu thức Super GPU Climax",
    raceModeHeading: "Chế độ chạy đua",
    toolHeading: "Công cụ vẽ",
    patternHeading: "Cách vẽ hình",
    btnRandomFx: "Chọn ngẫu nhiên",
    slowMoLbl: "Chiếu chậm ● Replay cận cảnh",
    sfxLbl: "Âm thanh Foley tự động",
    layoutHeading: "Bố cục Video",
    themeHeading: "Phong cách Nền",
    pacingHeading: "Nhịp độ video",
    textHeading: "Tiêu đề & Nhãn 4 Cấp",
    titleLbl: "Tiêu đề trên",
    subtitleLbl: "Dòng phụ",
    tierPresetLbl: "Bộ nhãn nhanh",
    exportHeading: "Xuất Video 60fps",
    qualityLbl: "Độ phân giải",
    fpsLbl: "Tốc độ khung hình",
    btnExportVideo: "Xuất Video (MP4)",
    exportingMsg: "Đang xuất video...",
    exportDoneMsg: "Đã tải video về máy!",
    exportHint: "Xuất H.264 MP4 qua WebCodecs (tự chuyển WebM nếu cần), kèm đầy đủ âm thanh.",
    btnPlay: "Phát",
    btnPause: "Tạm dừng",
    btnRestart: "Chạy lại",
    btnClimax: "Xem Super GPU!",
    effects: {
      paintball: { name: "Paintball Gatling", desc: "Nghiêng bảng 3D + súng GPU 10,000 nòng bắn bão màu" },
      laser: { name: "Hyper Laser Sweep", desc: "Tia laser quét ngang 0.35s đốt hiện ảnh HD rực rỡ" },
      stamp: { name: "Titan Stamp Slam", desc: "Con dấu SUPER GPU khổng lồ dập sầm rung màn hình" },
      vortex: { name: "Quantum Vortex Snap", desc: "6,000 hạt màu xoáy ngân hà rồi hút chặt thành ảnh" },
      matrix: { name: "Tensor Matrix Rain", desc: "Mưa mã ma trận rơi tốc độ cao kết tinh thành ảnh" },
      cuda_wave: { name: "CUDA Core Tile Wave", desc: "256 ô gạch 3D lật liên hoàn theo làn sóng chéo" },
      supernova: { name: "Supernova Cannon", desc: "4 khẩu pháo góc bắn confetti tụ tâm lóe sáng" },
      holo: { name: "Holo 3D Printer", desc: "Khung hologram dựng nổi rồi đổ màu từ dưới lên" }
    },
    raceModes: {
      sequential: "Tuần tự (Chuẩn gốc)",
      parallel: "Đua Song Song",
      staggered: "Đuổi Bắt Vượt Mặt",
      climax_only: "Chỉ Chiêu Cuối"
    },
    drawingTools: {
      pen: "Bút vẽ tay",
      gantry: "Tay máy Plotter",
      brush: "Cọ sơn vẩy mực",
      laser_cnc: "Tia Laser CNC",
      mspaint: "Bút MS Paint 98"
    },
    drawingPatterns: {
      strokes: "Nét tay từng đường",
      scanline: "Quét dòng X-Y",
      spiral: "Xoắn ốc từ tâm",
      tiles: "Ô lưới đa nhân",
      stipple: "Chấm điểm thủ công"
    },
    layouts: {
      classic_2x2: "Chuẩn 2×2 Dọc (9:16)",
      strip_1x4: "Ngang 1×4 (16:9)",
      duel_1v1: "Đấu 1v1 Siêu Nhanh (9:16)",
      tier_3: "3 Cấp Tiến Hóa (9:16)",
      benchmark_hud: "Benchmark Pro HUD (9:16)"
    },
    themes: {
      cream: "Giấy Kem Ấm (Gốc)",
      white: "Studio Trắng Sạch",
      cyber: "Cyber Neon Tối",
      blueprint: "Lưới Kỹ Thuật"
    },
    pacings: {
      fast: "Nhanh Viral (~12s)",
      balanced: "Cân Bằng (~20s)",
      classic: "Đầy Đủ (~30s)"
    },
    toastPasted: "Đã dán ảnh từ clipboard!",
    toastUrlErr: "Không tải được ảnh từ đường dẫn này.",
    iconPickerTitle: "Chọn Icon Card",
    iconNone: "Tắt icon",
    iconCustomPh: "Dán emoji...",
    iconUpload: "Tải ảnh",
    btnCancelExport: "Hủy",
    exportCancelledMsg: "Đã hủy xuất video."
  },
  ja: {
    brandSub: "ハードウェア描画レース動画スタジオ",
    tabImage: "画像",
    tabEffects: "Super GPU演出",
    tabLayout: "レイアウト",
    tabExport: "書き出し",
    dropTitle: "画像をドロップ または Cmd/Ctrl+V",
    dropSub: "PNG, JPG, WebP, SVG · ブラウザ完結",
    btnUpload: "ファイル選択",
    pastePlaceholder: "画像URLを貼り付け、または Cmd/Ctrl+V...",
    btnLoadUrl: "読込",
    removeBgLbl: "単色背景を自動透過",
    toleranceLbl: "しきい値",
    proModeLbl: "Pro 4画像モード（各枠に別画像）",
    proModeHint: "4つの枠にそれぞれ異なる画像を設定できます。",
    samplesHeading: "内蔵HDサンプル（クリックで拡大）",
    btnUseSample: "この画像を使う",
    promptHeading: "AI画像プロンプト生成",
    promptSubjectPh: "例: コーヒーを持つ宇宙飛行士の猫...",
    btnCopyPrompt: "プロンプトをコピー",
    promptCopied: "コピーしました！AIで画像を生成して Cmd+V で貼り付けてください。",
    fxHeading: "Super GPU クライマックス演出",
    raceModeHeading: "レースモード",
    toolHeading: "描画ツール",
    patternHeading: "描画パターン",
    btnRandomFx: "ランダム",
    slowMoLbl: "スローモーション ● Replay",
    sfxLbl: "効果音 (Foley SFX)",
    layoutHeading: "レイアウト",
    themeHeading: "背景テーマ",
    pacingHeading: "テンポ",
    textHeading: "タイトル・ラベル",
    titleLbl: "メインタイトル",
    subtitleLbl: "サブタイトル",
    tierPresetLbl: "ラベルプリセット",
    exportHeading: "60fps 動画書き出し",
    qualityLbl: "解像度",
    fpsLbl: "フレームレート",
    btnExportVideo: "MP4を書き出す",
    exportingMsg: "レンダリング中...",
    exportDoneMsg: "動画をダウンロードしました！",
    exportHint: "WebCodecsでH.264 MP4出力（未対応環境はWebM）＋効果音付き。",
    btnPlay: "再生",
    btnPause: "一時停止",
    btnRestart: "最初から",
    btnClimax: "Super GPU!",
    effects: {
      paintball: { name: "Paintball Gatling", desc: "3Dボード回転＋10,000連装ペイント砲" },
      laser: { name: "Hyper Laser Sweep", desc: "高出力レーザーが0.35秒でフルカラー焼き付け" },
      stamp: { name: "Titan Stamp Slam", desc: "巨大SUPER GPUスタンプが画面揺れで一撃刻印" },
      vortex: { name: "Quantum Vortex Snap", desc: "6,000個の粒子が渦を巻いて瞬時に収束" },
      matrix: { name: "Tensor Matrix Rain", desc: "高速マトリックスコードが画像へ結晶化" },
      cuda_wave: { name: "CUDA Core Tile Wave", desc: "256枚の3Dタイルが斜めウェーブで一斉反転" },
      supernova: { name: "Supernova Cannon", desc: "四隅のキャノンが中央へカラー爆発" },
      holo: { name: "Holo 3D Printer", desc: "ホログラム枠が下からスキャンして実体化" }
    },
    raceModes: {
      sequential: "順番 (定番)",
      parallel: "同時レース",
      staggered: "追い抜きリレー",
      climax_only: "Super GPUのみ"
    },
    drawingTools: {
      pen: "手描きペン",
      gantry: "プロッターアーム",
      brush: "インク筆",
      laser_cnc: "CNCレーザー",
      mspaint: "MSペイント98"
    },
    drawingPatterns: {
      strokes: "手描きストローク",
      scanline: "X-Yスキャン",
      spiral: "渦巻き描画",
      tiles: "並列タイル",
      stipple: "点描ドット"
    },
    layouts: {
      classic_2x2: "定番 2×2 縦 (9:16)",
      strip_1x4: "横長 1×4 (16:9)",
      duel_1v1: "1v1 超速対決 (9:16)",
      tier_3: "3段階進化 (9:16)",
      benchmark_hud: "ベンチマークHUD (9:16)"
    },
    themes: {
      cream: "クリーム紙 (定番)",
      white: "スタジオホワイト",
      cyber: "サイバーネオン",
      blueprint: "ブループリント"
    },
    pacings: {
      fast: "高速バズ (~12秒)",
      balanced: "バランス (~20秒)",
      classic: "クラシック (~30秒)"
    },
    toastPasted: "クリップボードから画像を読み込みました！",
    toastUrlErr: "URLから画像を読み込めませんでした。",
    iconPickerTitle: "カードアイコン",
    iconNone: "なし",
    iconCustomPh: "絵文字を入力...",
    iconUpload: "アップロード",
    btnCancelExport: "キャンセル",
    exportCancelledMsg: "書き出しをキャンセルしました。"
  },
  zh: {
    brandSub: "硬件绘图竞速视频工坊",
    tabImage: "图片",
    tabEffects: "超级GPU特效",
    tabLayout: "布局与文字",
    tabExport: "导出视频",
    dropTitle: "拖拽图片到此处，或按 Cmd/Ctrl+V 粘贴",
    dropSub: "支持 PNG, JPG, WebP, SVG · 纯浏览器本地处理",
    btnUpload: "选择文件",
    pastePlaceholder: "粘贴图片链接或按 Cmd/Ctrl+V...",
    btnLoadUrl: "加载",
    removeBgLbl: "自动去除纯色背景",
    toleranceLbl: "容差",
    proModeLbl: "专业四图模式（四格独立图片）",
    proModeHint: "可为四个硬件档位分别指定不同图片。",
    samplesHeading: "内置高清图库（点击预览大图）",
    btnUseSample: "使用此图",
    promptHeading: "AI 绘图提示词生成器",
    promptSubjectPh: "例如：拿着咖啡的可爱宇航员小猫...",
    btnCopyPrompt: "复制提示词",
    promptCopied: "已复制！粘贴给 AI 生成图片后，直接 Cmd+V 粘贴回这里即可。",
    fxHeading: "Super GPU 终极特效",
    raceModeHeading: "竞速模式",
    toolHeading: "绘制工具",
    patternHeading: "绘制方式",
    btnRandomFx: "随机特效",
    slowMoLbl: "慢动作 ● Replay 特写",
    sfxLbl: "合成音效 (Foley SFX)",
    layoutHeading: "视频布局",
    themeHeading: "画布主题",
    pacingHeading: "节奏时长",
    textHeading: "标题与档位标签",
    titleLbl: "顶部主标题",
    subtitleLbl: "副标题",
    tierPresetLbl: "标签预设",
    exportHeading: "导出 60fps 视频",
    qualityLbl: "分辨率",
    fpsLbl: "帧率",
    btnExportVideo: "导出视频 (MP4)",
    exportingMsg: "正在渲染视频...",
    exportDoneMsg: "视频已下载！",
    exportHint: "WebCodecs 导出 H.264 MP4（自动兼容 WebM），含完整音效。",
    btnPlay: "播放",
    btnPause: "暂停",
    btnRestart: "重播",
    btnClimax: "看高潮!",
    effects: {
      paintball: { name: "彩弹加特林", desc: "3D 画板侧倾 + 万管 GPU 彩弹齐射" },
      laser: { name: "超能激光扫描", desc: "等离子激光 0.35 秒横扫点亮全彩高清" },
      stamp: { name: "泰坦印章重砸", desc: "巨型 SUPER GPU 金属印章震屏一击成图" },
      vortex: { name: "量子漩涡吸附", desc: "6000 颗彩色粒子星云旋转瞬间归位" },
      matrix: { name: "张量矩阵代码雨", desc: "高速赛博代码雨坠落结晶为高清画面" },
      cuda_wave: { name: "CUDA 核心翻转波", desc: "256 块迷你 3D 瓦片对角波浪翻转" },
      supernova: { name: "超新星四炮齐发", desc: "四角加农炮齐射彩色粒子中央闪耀" },
      holo: { name: "全息 3D 打印", desc: "青色全息线框自下而上扫描固化上色" }
    },
    raceModes: {
      sequential: "顺序接力 (经典)",
      parallel: "四格同步竞速",
      staggered: "阶梯反超",
      climax_only: "直奔高潮"
    },
    drawingTools: {
      pen: "手绘铅笔",
      gantry: "机械绘图臂",
      brush: "泼墨画刷",
      laser_cnc: "CNC激光头",
      mspaint: "Win98画图笔"
    },
    drawingPatterns: {
      strokes: "手绘线条轮廓",
      scanline: "逐行扫描",
      spiral: "中心螺旋",
      tiles: "多核分块",
      stipple: "手工点彩"
    },
    layouts: {
      classic_2x2: "经典 2×2 竖屏 (9:16)",
      strip_1x4: "横屏 1×4 (16:9)",
      duel_1v1: "1v1 极速对决 (9:16)",
      tier_3: "三阶进化 (9:16)",
      benchmark_hud: "跑分监控 HUD (9:16)"
    },
    themes: {
      cream: "暖米纸纹 (经典)",
      white: "纯净白棚",
      cyber: "赛博霓虹暗色",
      blueprint: "工程蓝图"
    },
    pacings: {
      fast: "极速爆款 (~12秒)",
      balanced: "标准节奏 (~20秒)",
      classic: "完整经典 (~30秒)"
    },
    toastPasted: "已从剪贴板载入图片！",
    toastUrlErr: "无法从该链接加载图片。",
    iconPickerTitle: "选择卡片图标",
    iconNone: "无图标",
    iconCustomPh: "输入自定义表情...",
    iconUpload: "上传图标",
    btnCancelExport: "取消",
    exportCancelledMsg: "已取消导出。"
  },
  ko: {
    brandSub: "하드웨어 드로잉 레이스 스튜디오",
    tabImage: "이미지",
    tabEffects: "Super GPU 효과",
    tabLayout: "레이아웃",
    tabExport: "내보내기",
    dropTitle: "이미지를 드롭하거나 Cmd/Ctrl+V",
    dropSub: "PNG, JPG, WebP, SVG · 100% 브라우저 로컬",
    btnUpload: "파일 선택",
    pastePlaceholder: "이미지 URL 붙여넣기 또는 Cmd/Ctrl+V...",
    btnLoadUrl: "불러오기",
    removeBgLbl: "단색 배경 자동 제거",
    toleranceLbl: "허용치",
    proModeLbl: "Pro 4이미지 모드 (칸별 개별 이미지)",
    proModeHint: "4개 패널에 서로 다른 이미지를 넣을 수 있습니다.",
    samplesHeading: "내장 HD 갤러리 (클릭하여 확대)",
    btnUseSample: "이 이미지 사용",
    promptHeading: "AI 이미지 프롬프트 생성기",
    promptSubjectPh: "예: 커피를 든 귀여운 우주비행사 고양이...",
    btnCopyPrompt: "프롬프트 복사",
    promptCopied: "복사 완료! AI로 이미지를 만든 뒤 Cmd+V로 바로 붙여넣으세요.",
    fxHeading: "Super GPU 클라이맥스 연출",
    raceModeHeading: "레이스 모드",
    toolHeading: "그리기 도구",
    patternHeading: "그리기 방식",
    btnRandomFx: "랜덤 선택",
    slowMoLbl: "슬로우 모션 ● Replay",
    sfxLbl: "효과음 (Foley SFX)",
    layoutHeading: "비디오 레이아웃",
    themeHeading: "배경 테마",
    pacingHeading: "속도 프리셋",
    textHeading: "제목 및 라벨",
    titleLbl: "상단 제목",
    subtitleLbl: "부제목",
    tierPresetLbl: "라벨 프리셋",
    exportHeading: "60fps 비디오 내보내기",
    qualityLbl: "해상도",
    fpsLbl: "프레임레이트",
    btnExportVideo: "비디오 내보내기 (MP4)",
    exportingMsg: "비디오 렌더링 중...",
    exportDoneMsg: "비디오 다운로드 완료!",
    exportHint: "WebCodecs H.264 MP4 출력 (자동 WebM 폴백) 및 효과음 포함.",
    btnPlay: "재생",
    btnPause: "일시정지",
    btnRestart: "처음부터",
    btnClimax: "Super GPU!",
    effects: {
      paintball: { name: "페인트볼 개틀링", desc: "3D 보드 회전 + 1만 발 GPU 컬러 폭격" },
      laser: { name: "하이퍼 레이저 스윕", desc: "플라즈마 빔이 0.35초 만에 풀컬러 스캔" },
      stamp: { name: "타이탄 스탬프 슬램", desc: "거대 SUPER GPU 도장이 화면 진동과 함께 각인" },
      vortex: { name: "퀀텀 볼텍스 스냅", desc: "6,000개 컬러 입자가 은하 소용돌이로 수렴" },
      matrix: { name: "텐서 매트릭스 레인", desc: "초고속 코드 비가 선명한 이미지로 결정화" },
      cuda_wave: { name: "CUDA 코어 타일 웨이브", desc: "256개 3D 타일이 대각선 파도로 반전" },
      supernova: { name: "슈퍼노바 캐논", desc: "4코너 캐논이 중앙으로 픽셀 폭발" },
      holo: { name: "홀로 3D 프린터", desc: "홀로그램 와이어프레임이 아래에서 위로 출력" }
    },
    raceModes: {
      sequential: "순차 진행 (기본)",
      parallel: "동시 출발 레이스",
      staggered: "추월 릴레이",
      climax_only: "Super GPU만"
    },
    drawingTools: {
      pen: "손그림 펜",
      gantry: "플로터 암",
      brush: "잉크 붓",
      laser_cnc: "CNC 레이저",
      mspaint: "그림판98 커서"
    },
    drawingPatterns: {
      strokes: "손그림 윤곽선",
      scanline: "스캔라인",
      spiral: "중심 나선형",
      tiles: "멀티코어 타일",
      stipple: "점묘화"
    },
    layouts: {
      classic_2x2: "클래식 2×2 세로 (9:16)",
      strip_1x4: "와이드 1×4 (16:9)",
      duel_1v1: "1v1 초고속 대결 (9:16)",
      tier_3: "3단계 진화 (9:16)",
      benchmark_hud: "벤치마크 Pro HUD (9:16)"
    },
    themes: {
      cream: "따뜻한 크림 페이퍼",
      white: "스튜디오 클린 화이트",
      cyber: "사이버 다크 네온",
      blueprint: "블루프린트 그리드"
    },
    pacings: {
      fast: "빠른 바이럴 (~12초)",
      balanced: "밸런스 (~20초)",
      classic: "풀 클래식 (~30초)"
    },
    toastPasted: "클립보드에서 이미지를 불러왔습니다!",
    toastUrlErr: "URL에서 이미지를 불러올 수 없습니다.",
    iconPickerTitle: "카드 아이콘",
    iconNone: "없음",
    iconCustomPh: "이모지 입력...",
    iconUpload: "업로드",
    btnCancelExport: "취소",
    exportCancelledMsg: "내보내기가 취소되었습니다."
  }
};

export function buildAiPrompt(subject: string, style: string): string {
  const cleanSubject = subject.trim() || "cute plump yellow rubber duck";
  const styleMap: Record<string, string> = {
    clay: "3D cute Pixar-style smooth clay figurine, soft studio ambient occlusion, warm rim lighting",
    chibi: "adorable chibi mascot illustration, crisp bold dark outlines, vibrant glossy cel-shading",
    iso: "clean 3D isometric icon render, tactile matte plastic & metallic accents, soft studio lighting",
    anime: "vibrant anime die-cut sticker art, clean linework, rich saturated colors, expressive pose",
    vector: "ultra-crisp modern flat-shaded vector illustration, clean geometric shapes, high contrast"
  };
  const styleDesc = styleMap[style] || styleMap.clay;
  return `${cleanSubject}, ${styleDesc}, centered composition with generous padding on all sides, isolated on a pure solid flat white #FFFFFF background, no shadows on background, no text, no watermark, high contrast silhouette, 1:1 square aspect ratio`;
}
