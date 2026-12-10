import type { SampleArt } from "../types";

function radialCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  cLight: string,
  cMid: string,
  cDark: string,
  stroke = "#1E1B2E",
  lw = 14
) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.08, x, y, r);
  g.addColorStop(0, cLight);
  g.addColorStop(0.6, cMid);
  g.addColorStop(1, cDark);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function drawCuteEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.fillStyle = "#171422";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.32, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + r * 0.3, y + r * 0.25, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
}

export const SAMPLE_ARTS: SampleArt[] = [
  {
    id: "duck",
    tag: "VIRAL CLASSIC",
    name: { en: "Rubber Duck", vi: "Vịt Vàng Cổ Điển", ja: "イエローダック", zh: "经典小黄鸭", ko: "러버덕" },
    subtitle: { en: "Draw the duck", vi: "Vẽ chú vịt vàng", ja: "アヒルを描け", zh: "画一只小黄鸭", ko: "오리를 그려라" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Soft ground shadow
      ctx.fillStyle = "rgba(30,27,46,0.12)";
      ctx.beginPath();
      ctx.ellipse(500, 845, 250, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      // Orange webbed feet
      ctx.fillStyle = "#F97316";
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      for (const fx of [410, 565]) {
        ctx.beginPath();
        ctx.ellipse(fx, 815, 68, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Tail feather
      ctx.beginPath();
      ctx.moveTo(670, 560);
      ctx.quadraticCurveTo(835, 455, 795, 610);
      ctx.quadraticCurveTo(765, 710, 650, 715);
      ctx.closePath();
      ctx.fillStyle = "#FACC15";
      ctx.fill();
      ctx.stroke();
      // Plump body
      const bg = ctx.createRadialGradient(420, 540, 40, 500, 620, 260);
      bg.addColorStop(0, "#FEF08A");
      bg.addColorStop(0.55, "#FACC15");
      bg.addColorStop(1, "#EAB308");
      ctx.beginPath();
      ctx.ellipse(515, 645, 240, 175, -0.05, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.stroke();
      // Wing
      ctx.beginPath();
      ctx.ellipse(545, 655, 130, 80, -0.18, 0, Math.PI * 2);
      ctx.fillStyle = "#FDE047";
      ctx.fill();
      ctx.stroke();
      // Head
      radialCircle(ctx, 435, 375, 165, "#FEF9C3", "#FDE047", "#EAB308", "#1E1B2E", 14);
      // Tuft on top
      ctx.beginPath();
      ctx.moveTo(410, 215);
      ctx.quadraticCurveTo(435, 140, 470, 212);
      ctx.quadraticCurveTo(495, 155, 515, 224);
      ctx.fillStyle = "#FDE047";
      ctx.fill();
      ctx.stroke();
      // Orange beak
      const bkg = ctx.createLinearGradient(220, 380, 360, 440);
      bkg.addColorStop(0, "#FB923C");
      bkg.addColorStop(1, "#EA580C");
      ctx.beginPath();
      ctx.ellipse(290, 412, 86, 42, -0.08, 0, Math.PI * 2);
      ctx.fillStyle = bkg;
      ctx.fill();
      ctx.stroke();
      // Blush + Eye
      ctx.fillStyle = "rgba(251, 113, 133, 0.45)";
      ctx.beginPath();
      ctx.ellipse(425, 425, 34, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, 390, 355, 28);
      ctx.restore();
    }
  },
  {
    id: "cat",
    tag: "CUTE",
    name: { en: "Chubby Cat", vi: "Mèo Mập Hoodie", ja: "もち猫", zh: "胖橘猫", ko: "통통 고양이" },
    subtitle: { en: "Draw the cat", vi: "Vẽ chú mèo mập", ja: "猫を描け", zh: "画一只胖猫", ko: "고양이를 그려라" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.lineJoin = "round";
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#1E1B2E";
      // Tail
      ctx.beginPath();
      ctx.moveTo(690, 740);
      ctx.bezierCurveTo(850, 720, 860, 520, 760, 520);
      ctx.lineWidth = 54;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#1E1B2E";
      ctx.stroke();
      ctx.lineWidth = 32;
      ctx.strokeStyle = "#FB923C";
      ctx.stroke();
      // Ears
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#1E1B2E";
      for (const [ex, dir] of [[335, -1], [665, 1]]) {
        ctx.beginPath();
        ctx.moveTo(ex - dir * 55, 340);
        ctx.lineTo(ex + dir * 25, 165);
        ctx.lineTo(ex + dir * 95, 330);
        ctx.closePath();
        ctx.fillStyle = "#FB923C";
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ex - dir * 28, 315);
        ctx.lineTo(ex + dir * 20, 215);
        ctx.lineTo(ex + dir * 60, 310);
        ctx.closePath();
        ctx.fillStyle = "#FDA4AF";
        ctx.fill();
      }
      // Plump body/head blob
      radialCircle(ctx, 500, 565, 275, "#FFEDD5", "#FDBA74", "#EA580C", "#1E1B2E", 14);
      // Cream belly
      ctx.beginPath();
      ctx.ellipse(500, 675, 155, 125, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF7ED";
      ctx.fill();
      // Forehead stripes
      ctx.fillStyle = "#C2410C";
      for (const sx of [450, 500, 550]) {
        ctx.beginPath();
        ctx.roundRect(sx - 12, 305, 24, 64, 12);
        ctx.fill();
      }
      // Blush & Eyes
      ctx.fillStyle = "rgba(244, 63, 94, 0.35)";
      ctx.beginPath();
      ctx.ellipse(360, 515, 36, 20, 0, 0, Math.PI * 2);
      ctx.ellipse(640, 515, 36, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, 405, 460, 28);
      drawCuteEye(ctx, 595, 460, 28);
      // Nose & :3 mouth
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.ellipse(500, 490, 18, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(475, 515, 24, 0, Math.PI);
      ctx.arc(525, 515, 24, 0, Math.PI);
      ctx.stroke();
      // Paws
      for (const px of [385, 615]) {
        radialCircle(ctx, px, 795, 52, "#FFF7ED", "#FED7AA", "#FB923C", "#1E1B2E", 12);
      }
      ctx.restore();
    }
  },
  {
    id: "capybara",
    tag: "TRENDING",
    name: { en: "Zen Capybara", vi: "Capybara Cam", ja: "カピバラ", zh: "佛系卡皮巴拉", ko: "카피바라" },
    subtitle: { en: "Draw the capybara", vi: "Vẽ chú Capybara", ja: "カピバラを描け", zh: "画一只卡皮巴拉", ko: "카피바라 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Body
      const g = ctx.createRadialGradient(440, 520, 50, 500, 620, 290);
      g.addColorStop(0, "#D6A87C");
      g.addColorStop(0.6, "#A67247");
      g.addColorStop(1, "#784B2A");
      ctx.beginPath();
      ctx.roundRect(230, 410, 540, 390, 175);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.stroke();
      // Ears
      for (const ex of [355, 645]) {
        radialCircle(ctx, ex, 340, 44, "#B88459", "#8C5A34", "#6B4223", "#1E1B2E", 12);
      }
      // Head
      ctx.beginPath();
      ctx.roundRect(275, 315, 450, 310, 130);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.stroke();
      // Snout
      ctx.beginPath();
      ctx.ellipse(500, 515, 135, 86, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#C6956A";
      ctx.fill();
      ctx.stroke();
      // Chill half-closed eyes
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      for (const ex of [390, 610]) {
        ctx.beginPath();
        ctx.moveTo(ex - 28, 440);
        ctx.lineTo(ex + 28, 440);
        ctx.stroke();
      }
      // Yuzu orange on head!
      radialCircle(ctx, 500, 235, 88, "#FEF08A", "#FB923C", "#EA580C", "#1E1B2E", 12);
      ctx.fillStyle = "#22C55E";
      ctx.beginPath();
      ctx.ellipse(545, 145, 42, 20, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "gpu",
    tag: "HARDWARE",
    name: { en: "Super GPU Card", vi: "Card Super GPU", ja: "スーパーGPU", zh: "超级显卡", ko: "슈퍼 GPU" },
    subtitle: { en: "Draw the GPU", vi: "Vẽ card Super GPU", ja: "GPUを描け", zh: "画一张超级显卡", ko: "GPU 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 14;
      // Shroud body
      const sg = ctx.createLinearGradient(120, 260, 880, 720);
      sg.addColorStop(0, "#334155");
      sg.addColorStop(0.5, "#1E293B");
      sg.addColorStop(1, "#0F172A");
      ctx.beginPath();
      ctx.roundRect(110, 285, 780, 390, 38);
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.stroke();
      // RGB Neon Top Strip
      const rgb = ctx.createLinearGradient(150, 315, 850, 315);
      rgb.addColorStop(0, "#38BDF8");
      rgb.addColorStop(0.35, "#A855F7");
      rgb.addColorStop(0.7, "#F43F5E");
      rgb.addColorStop(1, "#FACC15");
      ctx.beginPath();
      ctx.roundRect(150, 310, 700, 26, 13);
      ctx.fillStyle = rgb;
      ctx.fill();
      // 3 Cooling Fans
      for (const fx of [265, 500, 735]) {
        radialCircle(ctx, fx, 505, 102, "#1E293B", "#0F172A", "#020617", "#64748B", 10);
        ctx.fillStyle = "#38BDF8";
        for (let b = 0; b < 7; b++) {
          ctx.save();
          ctx.translate(fx, 505);
          ctx.rotate((b * Math.PI * 2) / 7);
          ctx.beginPath();
          ctx.ellipse(46, 0, 42, 16, 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        radialCircle(ctx, fx, 505, 28, "#FDE047", "#F59E0B", "#B45309", "#111827", 6);
      }
      // Gold PCIe connector
      ctx.fillStyle = "#FACC15";
      ctx.beginPath();
      ctx.roundRect(220, 675, 420, 46, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "rocket",
    tag: "SPACE",
    name: { en: "Space Rocket", vi: "Tên Lửa Vũ Trụ", ja: "スペースロケット", zh: "宇宙火箭", ko: "우주 로켓" },
    subtitle: { en: "Draw the rocket", vi: "Vẽ tên lửa", ja: "ロケットを描け", zh: "画一枚火箭", ko: "로켓 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Exhaust flame
      ctx.beginPath();
      ctx.moveTo(420, 730);
      ctx.quadraticCurveTo(500, 940, 580, 730);
      ctx.closePath();
      ctx.fillStyle = "#F97316";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(455, 730);
      ctx.quadraticCurveTo(500, 860, 545, 730);
      ctx.closePath();
      ctx.fillStyle = "#FDE047";
      ctx.fill();
      // Fins
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.moveTo(350, 560);
      ctx.lineTo(220, 735);
      ctx.lineTo(360, 710);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(650, 560);
      ctx.lineTo(780, 735);
      ctx.lineTo(640, 710);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Rocket hull
      const hg = ctx.createLinearGradient(340, 200, 660, 720);
      hg.addColorStop(0, "#FFFFFF");
      hg.addColorStop(0.65, "#E2E8F0");
      hg.addColorStop(1, "#94A3B8");
      ctx.beginPath();
      ctx.moveTo(500, 120);
      ctx.quadraticCurveTo(685, 310, 645, 730);
      ctx.lineTo(355, 730);
      ctx.quadraticCurveTo(315, 310, 500, 120);
      ctx.closePath();
      ctx.fillStyle = hg;
      ctx.fill();
      ctx.stroke();
      // Red nose cone
      ctx.save();
      ctx.clip();
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(300, 110, 400, 175);
      ctx.restore();
      ctx.stroke();
      // Porthole window
      radialCircle(ctx, 500, 440, 92, "#94A3B8", "#475569", "#1E293B", "#1E1B2E", 12);
      radialCircle(ctx, 500, 440, 64, "#BAE6FD", "#38BDF8", "#0284C7", "#1E1B2E", 10);
      ctx.restore();
    }
  },
  {
    id: "robot",
    tag: "AI AGENT",
    name: { en: "Mini AI Bot", vi: "Robot AI Mini", ja: "ミニAIロボ", zh: "迷你AI机器人", ko: "미니 AI 봇" },
    subtitle: { en: "Draw the AI bot", vi: "Vẽ chú Robot AI", ja: "AIロボを描け", zh: "画一个AI机器人", ko: "AI 봇 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Antenna
      ctx.beginPath();
      ctx.moveTo(500, 260);
      ctx.lineTo(500, 165);
      ctx.stroke();
      radialCircle(ctx, 500, 145, 38, "#FDE047", "#FACC15", "#CA8A04", "#1E1B2E", 12);
      // Body
      ctx.beginPath();
      ctx.roundRect(320, 600, 360, 230, 64);
      ctx.fillStyle = "#38BDF8";
      ctx.fill();
      ctx.stroke();
      // Chest core
      radialCircle(ctx, 500, 715, 52, "#FEF08A", "#FACC15", "#EA580C", "#1E1B2E", 10);
      // Head
      const hg = ctx.createLinearGradient(230, 250, 770, 610);
      hg.addColorStop(0, "#F8FAFC");
      hg.addColorStop(0.6, "#CBD5E1");
      hg.addColorStop(1, "#94A3B8");
      ctx.beginPath();
      ctx.roundRect(235, 255, 530, 360, 96);
      ctx.fillStyle = hg;
      ctx.fill();
      ctx.stroke();
      // Visor screen
      ctx.beginPath();
      ctx.roundRect(290, 320, 420, 220, 56);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.stroke();
      // Glowing cyan eyes
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.roundRect(365, 385, 76, 90, 34);
      ctx.roundRect(559, 385, 76, 90, 34);
      ctx.fill();
      ctx.restore();
    }
  },
  {
    id: "ramen",
    tag: "FOOD",
    name: { en: "Hot Ramen Bowl", vi: "Tô Mì Ramen", ja: "熱々ラーメン", zh: "热腾腾拉面", ko: "뜨끈한 라멘" },
    subtitle: { en: "Draw the ramen", vi: "Vẽ tô mì Ramen", ja: "ラーメンを描け", zh: "画一碗拉面", ko: "라멘 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Chopsticks
      ctx.strokeStyle = "#92400E";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(640, 210);
      ctx.lineTo(860, 140);
      ctx.moveTo(655, 255);
      ctx.lineTo(875, 210);
      ctx.stroke();
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Bowl
      ctx.beginPath();
      ctx.arc(500, 480, 330, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = "#EF4444";
      ctx.fill();
      ctx.stroke();
      // Broth surface
      ctx.beginPath();
      ctx.ellipse(500, 480, 330, 115, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#F59E0B";
      ctx.fill();
      ctx.stroke();
      // Noodles waves
      ctx.strokeStyle = "#FEF08A";
      ctx.lineWidth = 20;
      for (let y = 445; y <= 525; y += 34) {
        ctx.beginPath();
        ctx.moveTo(250, y);
        ctx.bezierCurveTo(360, y - 24, 460, y + 24, 580, y - 14);
        ctx.stroke();
      }
      // Egg + Narutomaki
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.ellipse(360, 460, 75, 55, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.stroke();
      radialCircle(ctx, 360, 460, 32, "#FDE047", "#F97316", "#EA580C", "#1E1B2E", 8);
      radialCircle(ctx, 645, 455, 62, "#FFFFFF", "#FFF1F2", "#FECDD3", "#1E1B2E", 10);
      ctx.strokeStyle = "#F43F5E";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(645, 455, 26, 0, Math.PI * 3.2);
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "boba",
    tag: "DRINK",
    name: { en: "Boba Milk Tea", vi: "Trà Sữa Trân Châu", ja: "タピオカミルクティー", zh: "珍珠奶茶", ko: "버블티" },
    subtitle: { en: "Draw the boba tea", vi: "Vẽ ly trà sữa", ja: "タピオカを描け", zh: "画一杯奶茶", ko: "버블티 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Giant straw
      ctx.fillStyle = "#F43F5E";
      ctx.beginPath();
      ctx.roundRect(465, 110, 70, 260, 14);
      ctx.fill();
      ctx.stroke();
      // Cup body
      ctx.beginPath();
      ctx.moveTo(275, 340);
      ctx.lineTo(725, 340);
      ctx.lineTo(655, 835);
      ctx.quadraticCurveTo(500, 875, 345, 835);
      ctx.closePath();
      ctx.fillStyle = "#FDE68A";
      ctx.fill();
      ctx.stroke();
      // Dome lid
      ctx.beginPath();
      ctx.arc(500, 340, 225, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fill();
      ctx.stroke();
      // Pearls
      ctx.fillStyle = "#292524";
      for (const [bx, by] of [[395, 785], [465, 800], [535, 795], [600, 780], [430, 725], [510, 735], [575, 720]]) {
        ctx.beginPath();
        ctx.arc(bx, by, 28, 0, Math.PI * 2);
        ctx.fill();
      }
      // Kawaii face
      drawCuteEye(ctx, 420, 520, 24);
      drawCuteEye(ctx, 580, 520, 24);
      ctx.beginPath();
      ctx.arc(500, 545, 28, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "diamond",
    tag: "SHINY",
    name: { en: "Prism Diamond", vi: "Kim Cương Pha Lê", ja: "ダイヤモンド", zh: "璀璨钻石", ko: "다이아몬드" },
    subtitle: { en: "Draw the diamond", vi: "Vẽ viên kim cương", ja: "ダイヤを描け", zh: "画一颗钻石", ko: "다이아몬드 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      ctx.lineJoin = "round";
      // Main gem polygon
      ctx.beginPath();
      ctx.moveTo(270, 240);
      ctx.lineTo(730, 240);
      ctx.lineTo(860, 420);
      ctx.lineTo(500, 835);
      ctx.lineTo(140, 420);
      ctx.closePath();
      const g = ctx.createLinearGradient(180, 240, 820, 820);
      g.addColorStop(0, "#E0F2FE");
      g.addColorStop(0.45, "#38BDF8");
      g.addColorStop(1, "#0284C7");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.stroke();
      // Facets
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.moveTo(270, 240);
      ctx.lineTo(730, 240);
      ctx.lineTo(640, 420);
      ctx.lineTo(360, 420);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(140, 420);
      ctx.lineTo(860, 420);
      ctx.moveTo(360, 420);
      ctx.lineTo(500, 835);
      ctx.lineTo(640, 420);
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "corgi",
    tag: "PET",
    name: { en: "Happy Corgi", vi: "Chú Corgi Vui Vẻ", ja: "コーギー", zh: "开心柯基", ko: "해피 웰시코기" },
    subtitle: { en: "Draw the corgi", vi: "Vẽ chú Corgi", ja: "コーギーを描け", zh: "画一只柯基", ko: "코기 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Big pointy corgi ears
      for (const [ex, dir] of [[315, -1], [685, 1]]) {
        ctx.beginPath();
        ctx.ellipse(ex + dir * 25, 290, 82, 150, dir * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = "#F59E0B";
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(ex + dir * 25, 305, 42, 95, dir * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = "#FECDD3";
        ctx.fill();
      }
      // Head
      radialCircle(ctx, 500, 540, 260, "#FEF3C7", "#F59E0B", "#D97706", "#1E1B2E", 14);
      // White muzzle mask
      ctx.beginPath();
      ctx.moveTo(500, 390);
      ctx.quadraticCurveTo(560, 520, 725, 575);
      ctx.quadraticCurveTo(645, 795, 500, 800);
      ctx.quadraticCurveTo(355, 795, 275, 575);
      ctx.quadraticCurveTo(440, 520, 500, 390);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      drawCuteEye(ctx, 395, 495, 28);
      drawCuteEye(ctx, 605, 495, 28);
      // Black nose & pink tongue
      ctx.fillStyle = "#1E1B2E";
      ctx.beginPath();
      ctx.ellipse(500, 560, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.roundRect(468, 610, 64, 78, 32);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "frog",
    tag: "MEME",
    name: { en: "Chill Frog", vi: "Ếch Xanh Chill", ja: "のんびりカエル", zh: "悠闲青蛙", ko: "칠 프로그" },
    subtitle: { en: "Draw the frog", vi: "Vẽ chú ếch xanh", ja: "カエルを描け", zh: "画一只青蛙", ko: "개구리 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Eye bumps
      for (const ex of [355, 645]) {
        radialCircle(ctx, ex, 340, 96, "#BBF7D0", "#4ADE80", "#16A34A", "#1E1B2E", 14);
      }
      // Wide frog head/body
      const g = ctx.createRadialGradient(450, 480, 50, 500, 580, 310);
      g.addColorStop(0, "#86EFAC");
      g.addColorStop(0.6, "#22C55E");
      g.addColorStop(1, "#15803D");
      ctx.beginPath();
      ctx.ellipse(500, 575, 310, 230, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.stroke();
      // Cream chin
      ctx.beginPath();
      ctx.ellipse(500, 675, 200, 105, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#FEF9C3";
      ctx.fill();
      // Big eyes
      for (const ex of [355, 645]) {
        radialCircle(ctx, ex, 340, 60, "#FFFFFF", "#FFFFFF", "#E2E8F0", "#1E1B2E", 10);
        drawCuteEye(ctx, ex, 340, 30);
      }
      // Rosy cheeks + wide smile
      ctx.fillStyle = "rgba(251, 113, 133, 0.5)";
      ctx.beginPath();
      ctx.ellipse(295, 550, 42, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(705, 550, 42, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(500, 520, 120, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }
  },
  {
    id: "astro",
    tag: "SCI-FI",
    name: { en: "Astro Cat", vi: "Mèo Phi Hành Gia", ja: "宇宙猫", zh: "宇航员小猫", ko: "우주 고양이" },
    subtitle: { en: "Draw Astro Cat", vi: "Vẽ Mèo Phi Hành Gia", ja: "宇宙猫を描け", zh: "画宇航员小猫", ko: "우주 고양이 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      ctx.strokeStyle = "#1E1B2E";
      ctx.lineWidth = 14;
      // Spacesuit body
      ctx.beginPath();
      ctx.roundRect(305, 595, 390, 245, 90);
      ctx.fillStyle = "#F8FAFC";
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.roundRect(410, 675, 180, 90, 24);
      ctx.fill();
      ctx.stroke();
      // Helmet outer glass
      radialCircle(ctx, 500, 430, 265, "#E0F2FE", "#BAE6FD", "#7DD3FC", "#1E1B2E", 16);
      // Cat inside helmet
      for (const [ex, dir] of [[390, -1], [610, 1]]) {
        ctx.beginPath();
        ctx.moveTo(ex - dir * 35, 360);
        ctx.lineTo(ex + dir * 15, 250);
        ctx.lineTo(ex + dir * 65, 355);
        ctx.closePath();
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.stroke();
      }
      radialCircle(ctx, 500, 460, 155, "#FFFFFF", "#F8FAFC", "#E2E8F0", "#1E1B2E", 12);
      drawCuteEye(ctx, 435, 445, 24);
      drawCuteEye(ctx, 565, 445, 24);
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.ellipse(500, 478, 16, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Glass reflection arc
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(500, 430, 225, -2.5, -1.7);
      ctx.stroke();
      ctx.restore();
    }
  }
];

export function renderSampleToCanvas(sample: SampleArt, size = 512): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  sample.draw(ctx, size);
  return c;
}
