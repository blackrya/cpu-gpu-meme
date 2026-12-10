import type { SampleArt } from "../types";

/** Deterministic pseudo-random wobble so hand-drawn meme art has authentic shaky comic ink! */
function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function wobblyEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  seed = 1,
  lw = 16,
  rot = 0
) {
  const steps = 28;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const j = (hash(seed * 97 + i * 13) - 0.5) * 14;
    const px = Math.cos(a) * (rx + j);
    const py = Math.sin(a) * (ry + j * 0.85);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  // Double-sketch hand-drawn comic ink outline
  ctx.strokeStyle = "#181520";
  ctx.lineWidth = lw;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();
}

function wobblyLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  lw = 14,
  color = "#181520",
  seed = 1
) {
  const segs = 6;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const j = i === 0 || i === segs ? 0 : (hash(seed * 31 + i * 7) - 0.5) * 14;
    const px = x1 + (x2 - x1) * t + j;
    const py = y1 + (y2 - y1) * t - j * 0.6;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();
}

function derpyEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, pupilDx = 0, pupilDy = 0, seed = 1) {
  wobblyEllipse(ctx, x, y, r, r * 1.06, "#FFFFFF", seed, 12);
  ctx.fillStyle = "#14121C";
  ctx.beginPath();
  ctx.arc(x + pupilDx, y + pupilDy, Math.max(10, r * 0.36), 0, Math.PI * 2);
  ctx.fill();
}

function comicHatch(ctx: CanvasRenderingContext2D, x: number, y: number, count: number, len: number, angle = 0.6) {
  ctx.save();
  ctx.strokeStyle = "rgba(24, 21, 32, 0.32)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const ox = x + i * 16;
    ctx.beginPath();
    ctx.moveTo(ox, y);
    ctx.lineTo(ox + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();
}

export const SAMPLE_ARTS: SampleArt[] = [
  {
    id: "derpy_duck",
    tag: "VIRAL MEME",
    name: { en: "Derpy Duck", vi: "Vịt Mỏ Lệch", ja: "アホ顔アヒル", zh: "歪嘴呆呆鸭", ko: "멍청 오리" },
    subtitle: { en: "Draw the duck", vi: "Vẽ chú vịt ngáo", ja: "アヒルを描け", zh: "画一只呆鸭", ko: "오리를 그려라" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Crooked feet
      wobblyEllipse(ctx, 415, 835, 72, 26, "#FB923C", 1, 14, -0.1);
      wobblyEllipse(ctx, 595, 845, 72, 26, "#FB923C", 2, 14, 0.14);
      // Lumpy duck body
      wobblyEllipse(ctx, 520, 650, 240, 178, "#FACC15", 3, 18, -0.06);
      comicHatch(ctx, 535, 715, 6, 46, 0.7);
      // Tiny goofy wing
      wobblyEllipse(ctx, 590, 650, 105, 62, "#FDE047", 4, 15, 0.25);
      // Wobble head
      wobblyEllipse(ctx, 430, 365, 162, 155, "#FDE047", 5, 18, 0.05);
      // Messy 3-hair tuft
      wobblyLine(ctx, 415, 210, 385, 125, 14, "#181520", 6);
      wobblyLine(ctx, 445, 205, 455, 115, 14, "#181520", 7);
      wobblyLine(ctx, 475, 215, 520, 145, 14, "#181520", 8);
      // Crooked derpy beak sticking sideways!
      wobblyEllipse(ctx, 275, 425, 108, 44, "#F97316", 9, 16, -0.22);
      wobblyLine(ctx, 185, 435, 345, 415, 10, "#181520", 10);
      // One giant eye + one tiny derp eye looking opposite ways!
      derpyEye(ctx, 365, 335, 48, -14, -10, 11);
      derpyEye(ctx, 478, 355, 32, 10, 6, 12);
      // Sweat drop
      wobblyEllipse(ctx, 560, 290, 18, 32, "#38BDF8", 13, 10, 0.2);
      ctx.restore();
    }
  },
  {
    id: "derp_doge",
    tag: "CLASSIC MEME",
    name: { en: "Smug Doge", vi: "Shiba Nhìn Đểu", ja: "ドヤ顔柴犬", zh: "斜眼柴犬", ko: "능글 시바견" },
    subtitle: { en: "Draw the Doge", vi: "Vẽ Shiba nhìn đểu", ja: "柴犬を描け", zh: "画一只柴犬", ko: "시바견 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Pointy ears
      ctx.fillStyle = "#EAB308";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 18;
      ctx.lineJoin = "round";
      for (const [x1, x2, x3] of [[240, 290, 410], [760, 710, 590]]) {
        ctx.beginPath();
        ctx.moveTo(x1, 380);
        ctx.lineTo(x2, 150);
        ctx.lineTo(x3, 310);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Chubby meme Doge face
      wobblyEllipse(ctx, 500, 555, 285, 255, "#F59E0B", 20, 18);
      wobblyEllipse(ctx, 500, 635, 215, 160, "#FEF3C7", 21, 0);
      // Iconic side-eye Doge look!
      derpyEye(ctx, 385, 485, 42, -18, 2, 22);
      derpyEye(ctx, 615, 485, 42, -18, 2, 23);
      // Raised smug eyebrows
      wobblyLine(ctx, 330, 420, 435, 405, 14, "#181520", 24);
      wobblyLine(ctx, 565, 415, 670, 435, 14, "#181520", 25);
      // Big black snoot + smirk
      wobblyEllipse(ctx, 500, 575, 46, 32, "#181520", 26, 10);
      wobblyLine(ctx, 430, 655, 585, 635, 14, "#181520", 27);
      // Cheek blush
      wobblyEllipse(ctx, 310, 575, 40, 22, "#FDA4AF", 28, 0);
      wobblyEllipse(ctx, 690, 575, 40, 22, "#FDA4AF", 29, 0);
      ctx.restore();
    }
  },
  {
    id: "grumpy_cat",
    tag: "MOOD",
    name: { en: "Grumpy Chonk Cat", vi: "Mèo Béo Mặt Quạu", ja: "キレ顔デブ猫", zh: "臭脸胖猫", ko: "화난 뚱냥이" },
    subtitle: { en: "Draw the grumpy cat", vi: "Vẽ mèo béo mặt quạu", ja: "デブ猫を描け", zh: "画臭脸胖猫", ko: "화난 고양이 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Stubby ears
      ctx.fillStyle = "#D6D3D1";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 18;
      for (const [x1, x2, x3] of [[250, 315, 405], [750, 685, 595]]) {
        ctx.beginPath();
        ctx.moveTo(x1, 360);
        ctx.lineTo(x2, 185);
        ctx.lineTo(x3, 325);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Double-chin chonk body!
      wobblyEllipse(ctx, 500, 625, 310, 240, "#E7E5E4", 30, 18);
      wobblyEllipse(ctx, 500, 480, 250, 195, "#F5F5F4", 31, 18);
      // Forehead M-markings
      wobblyLine(ctx, 455, 310, 455, 375, 14, "#57534E", 32);
      wobblyLine(ctx, 500, 300, 500, 385, 14, "#57534E", 33);
      wobblyLine(ctx, 545, 310, 545, 375, 14, "#57534E", 34);
      // Angry squinted judging eyes
      derpyEye(ctx, 390, 470, 40, 0, 6, 35);
      derpyEye(ctx, 610, 470, 40, 0, 6, 36);
      // Heavy angry V-eyebrows
      wobblyLine(ctx, 330, 415, 455, 455, 20, "#181520", 37);
      wobblyLine(ctx, 670, 415, 545, 455, 20, "#181520", 38);
      // Upside-down grumpy frown
      wobblyEllipse(ctx, 500, 525, 24, 16, "#FB7185", 39, 10);
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(500, 620, 64, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      // Angry vein mark on head
      wobblyLine(ctx, 685, 295, 725, 335, 12, "#EF4444", 40);
      wobblyLine(ctx, 725, 295, 685, 335, 12, "#EF4444", 41);
      ctx.restore();
    }
  },
  {
    id: "smug_frog",
    tag: "TROLL",
    name: { en: "Smug Meme Frog", vi: "Ếch Xanh Cà Khịa", ja: "ニヤけカエル", zh: "阴阳怪气蛙", ko: "비웃는 개구리" },
    subtitle: { en: "Draw the smug frog", vi: "Vẽ ếch cà khịa", ja: "カエルを描け", zh: "画阴阳青蛙", ko: "개구리 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Giant bulging frog eye mounds
      wobblyEllipse(ctx, 345, 310, 125, 108, "#4ADE80", 45, 18);
      wobblyEllipse(ctx, 655, 310, 125, 108, "#4ADE80", 46, 18);
      // Wide lumpy frog face
      wobblyEllipse(ctx, 500, 575, 340, 230, "#22C55E", 47, 18);
      // Heavy half-lidded smug eyes
      derpyEye(ctx, 345, 325, 66, 16, 4, 48);
      derpyEye(ctx, 655, 325, 66, 16, 4, 49);
      wobblyEllipse(ctx, 345, 275, 74, 34, "#4ADE80", 50, 12);
      wobblyEllipse(ctx, 655, 275, 74, 34, "#4ADE80", 51, 12);
      // Thick coral meme lips smirking!
      wobblyEllipse(ctx, 515, 635, 195, 48, "#F87171", 52, 16, -0.08);
      wobblyLine(ctx, 330, 645, 695, 610, 12, "#181520", 53);
      ctx.restore();
    }
  },
  {
    id: "screaming_chicken",
    tag: "CHAOS",
    name: { en: "Screaming Chicken", vi: "Gà Cao Su Hét", ja: "絶叫チキン", zh: "尖叫橡胶鸡", ko: "절규 고무닭" },
    subtitle: { en: "Draw the chicken", vi: "Vẽ gà cao su la hét", ja: "絶叫チキンを描け", zh: "画一只尖叫鸡", ko: "고무닭 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Red comb flopping wildly
      wobblyEllipse(ctx, 430, 175, 58, 72, "#EF4444", 60, 15, -0.3);
      wobblyEllipse(ctx, 515, 155, 52, 68, "#EF4444", 61, 15, 0.1);
      // Long rubber neck + head
      wobblyEllipse(ctx, 500, 655, 155, 225, "#FACC15", 62, 18);
      wobblyEllipse(ctx, 500, 355, 175, 175, "#FDE047", 63, 18);
      // Giant WIDE-OPEN screaming mouth!
      wobblyEllipse(ctx, 500, 495, 138, 132, "#991B1B", 64, 18);
      wobblyEllipse(ctx, 500, 565, 86, 48, "#FB7185", 65, 12);
      // Red beak rim
      wobblyLine(ctx, 355, 455, 500, 380, 18, "#F97316", 66);
      wobblyLine(ctx, 645, 455, 500, 380, 18, "#F97316", 67);
      // Bug-eyed panic eyes!
      derpyEye(ctx, 415, 315, 56, -8, -12, 68);
      derpyEye(ctx, 585, 315, 56, 12, 8, 69);
      // Scream shock lines
      wobblyLine(ctx, 180, 420, 265, 455, 14, "#EF4444", 70);
      wobblyLine(ctx, 820, 420, 735, 455, 14, "#EF4444", 71);
      wobblyLine(ctx, 170, 535, 260, 525, 14, "#EF4444", 72);
      wobblyLine(ctx, 830, 535, 740, 525, 14, "#EF4444", 73);
      ctx.restore();
    }
  },
  {
    id: "chill_capy",
    tag: "UNBOTHERED",
    name: { en: "Cool Capybara", vi: "Capybara Kính Râm", ja: "サングラスカピバラ", zh: "墨镜卡皮巴拉", ko: "선글라스 카피바라" },
    subtitle: { en: "Draw the capybara", vi: "Vẽ Capybara kính râm", ja: "カピバラを描け", zh: "画墨镜卡皮巴拉", ko: "카피바라 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Potato-shaped capy body & head
      wobblyEllipse(ctx, 500, 625, 290, 215, "#A67247", 80, 18);
      wobblyEllipse(ctx, 345, 345, 46, 46, "#8C5A34", 81, 14);
      wobblyEllipse(ctx, 655, 345, 46, 46, "#8C5A34", 82, 14);
      wobblyEllipse(ctx, 500, 470, 245, 185, "#B88459", 83, 18);
      // Giant Deal-With-It pixel sunglasses!
      ctx.fillStyle = "#111827";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 14;
      ctx.fillRect(285, 405, 185, 82);
      ctx.fillRect(530, 405, 185, 82);
      ctx.fillRect(465, 422, 70, 28);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(310, 422, 34, 18);
      ctx.fillRect(555, 422, 34, 18);
      // Tangerine on head!
      wobblyEllipse(ctx, 500, 225, 84, 76, "#FB923C", 84, 15);
      wobblyEllipse(ctx, 545, 145, 44, 20, "#22C55E", 85, 12, -0.35);
      // Chill snout
      wobblyEllipse(ctx, 500, 565, 118, 65, "#C6956A", 86, 14);
      wobblyLine(ctx, 470, 585, 530, 585, 12, "#181520", 87);
      ctx.restore();
    }
  },
  {
    id: "dead_dev",
    tag: "DEV LIFE",
    name: { en: "3AM Dead Dev", vi: "Dev Thức Đêm 3h", ja: "深夜3時の開発者", zh: "凌晨3点程序员", ko: "새벽3시 개발자" },
    subtitle: { en: "Draw the 3AM dev", vi: "Vẽ Dev 3h sáng", ja: "開発者を描け", zh: "画凌晨3点程序员", ko: "새벽 개발자 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Messy hoodie body
      wobblyEllipse(ctx, 500, 765, 250, 155, "#334155", 90, 18);
      // Tired head
      wobblyEllipse(ctx, 500, 445, 205, 215, "#FDE68A", 91, 18);
      // Bedhead messy hair spikes
      for (let i = 0; i < 6; i++) {
        wobblyLine(ctx, 355 + i * 56, 260, 325 + i * 68, 165 + (i % 2) * 35, 18, "#1E293B", 92 + i);
      }
      // Heavy purple eyebags + bloodshot spiral eyes!
      wobblyEllipse(ctx, 415, 485, 58, 36, "#A855F7", 98, 0);
      wobblyEllipse(ctx, 585, 485, 58, 36, "#A855F7", 99, 0);
      derpyEye(ctx, 415, 445, 46, 8, -4, 100);
      derpyEye(ctx, 585, 445, 46, -12, 8, 101);
      // Wobbly exhausted mouth
      wobblyLine(ctx, 435, 565, 565, 575, 14, "#181520", 102);
      // Giant shaking Coffee Mug!
      wobblyEllipse(ctx, 735, 705, 95, 105, "#FFFFFF", 103, 16);
      wobblyLine(ctx, 710, 560, 725, 495, 10, "#94A3B8", 104);
      wobblyLine(ctx, 760, 560, 775, 485, 10, "#94A3B8", 105);
      ctx.fillStyle = "#92400E";
      ctx.font = '800 44px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("BUG", 735, 720);
      ctx.restore();
    }
  },
  {
    id: "potato_pc",
    tag: "HARDWARE",
    name: { en: "Potato PC", vi: "Khoai Tây Bốc Khói", ja: "じゃがいもPC", zh: "冒烟土豆电脑", ko: "감자 PC" },
    subtitle: { en: "Draw the Potato PC", vi: "Vẽ PC khoai tây", ja: "じゃがいもPCを描け", zh: "画土豆电脑", ko: "감자 PC 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Smoke clouds rising!
      wobblyEllipse(ctx, 465, 185, 72, 52, "#CBD5E1", 110, 12);
      wobblyEllipse(ctx, 565, 145, 88, 62, "#E2E8F0", 111, 12);
      // Lumpy potato body
      wobblyEllipse(ctx, 500, 575, 290, 215, "#D97706", 112, 18, -0.08);
      // Copper wires & alligator clips stuck in potato!
      wobblyLine(ctx, 215, 485, 315, 525, 16, "#EF4444", 113);
      wobblyLine(ctx, 785, 465, 685, 525, 16, "#38BDF8", 114);
      // Crying panic eyes + waterfall tears!
      wobblyEllipse(ctx, 415, 625, 24, 92, "#38BDF8", 115, 0);
      wobblyEllipse(ctx, 585, 625, 24, 92, "#38BDF8", 116, 0);
      derpyEye(ctx, 415, 515, 46, 0, 8, 117);
      derpyEye(ctx, 585, 515, 46, 0, 8, 118);
      // Screaming wiggly mouth
      wobblyEllipse(ctx, 500, 645, 72, 48, "#7F1D1D", 119, 14);
      ctx.restore();
    }
  },
  {
    id: "boba_bear",
    tag: "DERP CUTE",
    name: { en: "Boba Derp Bear", vi: "Gấu Ngáo Trà Sữa", ja: "タピオカ熊", zh: "奶茶呆呆熊", ko: "버블티 곰" },
    subtitle: { en: "Draw the boba bear", vi: "Vẽ gấu ngáo trà sữa", ja: "タピオカ熊を描け", zh: "画奶茶呆熊", ko: "버블티 곰 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Round bear ears
      wobblyEllipse(ctx, 315, 265, 84, 84, "#92400E", 120, 18);
      wobblyEllipse(ctx, 685, 265, 84, 84, "#92400E", 121, 18);
      // Squishy bear head
      wobblyEllipse(ctx, 500, 515, 285, 265, "#B45309", 122, 18);
      wobblyEllipse(ctx, 500, 585, 138, 102, "#FEF3C7", 123, 14);
      // Crossed derpy eyes staring at straw!
      derpyEye(ctx, 390, 465, 44, 16, 8, 124);
      derpyEye(ctx, 610, 465, 44, -16, 8, 125);
      // Big boba cup + straw in mouth!
      wobblyEllipse(ctx, 500, 775, 115, 115, "#FDE68A", 126, 16);
      wobblyLine(ctx, 500, 745, 500, 565, 24, "#F43F5E", 127);
      // Chubby pink cheeks
      wobblyEllipse(ctx, 315, 565, 46, 28, "#FB7185", 128, 0);
      wobblyEllipse(ctx, 685, 565, 46, 28, "#FB7185", 129, 0);
      ctx.restore();
    }
  },
  {
    id: "goofy_shark",
    tag: "GOOFY",
    name: { en: "Goofy Shark", vi: "Cá Mập Răng Sún", ja: "おバカサメ", zh: "缺牙憨憨鲨", ko: "바보 상어" },
    subtitle: { en: "Draw the goofy shark", vi: "Vẽ cá mập răng sún", ja: "サメを描け", zh: "画缺牙鲨鱼", ko: "상어 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Dorsal fin
      ctx.fillStyle = "#38BDF8";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(420, 290);
      ctx.quadraticCurveTo(510, 100, 620, 310);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Plump shark head/body
      wobblyEllipse(ctx, 500, 555, 305, 265, "#38BDF8", 130, 18);
      // Giant goofy toothy grin with missing gap teeth!
      wobblyEllipse(ctx, 500, 635, 225, 120, "#991B1B", 131, 16);
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 10;
      for (const tx of [345, 415, 545, 620]) {
        ctx.beginPath();
        ctx.moveTo(tx - 24, 535);
        ctx.lineTo(tx, 595);
        ctx.lineTo(tx + 24, 535);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Goofy wide-set eyes
      derpyEye(ctx, 325, 445, 52, 12, -10, 132);
      derpyEye(ctx, 675, 445, 44, -10, 12, 133);
      ctx.restore();
    }
  },
  {
    id: "overheat_brain",
    tag: "OVERCLOCK",
    name: { en: "Overheating Brain", vi: "Não Quá Tải", ja: "オーバーヒート脳", zh: "过载冒烟大脑", ko: "과열된 뇌" },
    subtitle: { en: "Draw the brain", vi: "Vẽ bộ não bốc khói", ja: "脳を描け", zh: "画过载大脑", ko: "과열 뇌 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Fire flames shooting out top!
      wobblyEllipse(ctx, 430, 215, 64, 98, "#EF4444", 140, 14, -0.2);
      wobblyEllipse(ctx, 565, 205, 68, 108, "#F97316", 141, 14, 0.2);
      wobblyEllipse(ctx, 500, 235, 54, 82, "#FDE047", 142, 12);
      // Squiggly pink brain lobes
      wobblyEllipse(ctx, 395, 535, 185, 215, "#F472B6", 143, 18);
      wobblyEllipse(ctx, 605, 535, 185, 215, "#F472B6", 144, 18);
      // Brain squiggles
      wobblyLine(ctx, 325, 445, 425, 435, 12, "#BE185D", 145);
      wobblyLine(ctx, 575, 445, 675, 455, 12, "#BE185D", 146);
      // Dizzy eyes!
      derpyEye(ctx, 415, 555, 52, -14, 14, 147);
      derpyEye(ctx, 585, 555, 52, 14, -14, 148);
      // Melting wavy mouth
      wobblyLine(ctx, 415, 675, 585, 665, 16, "#181520", 149);
      ctx.restore();
    }
  },
  {
    id: "gpu_gremlin",
    tag: "BOSS MEME",
    name: { en: "Flaming GPU Gremlin", vi: "Quái Vật GPU Cháy", ja: "爆炎GPUモンスター", zh: "暴走火焰显卡", ko: "불타는 GPU 괴물" },
    subtitle: { en: "Draw the GPU boss", vi: "Vẽ quái vật GPU", ja: "GPUモンスターを描け", zh: "画暴走显卡", ko: "GPU 괴물 그리기" },
    draw(ctx, s) {
      ctx.save();
      ctx.scale(s / 1000, s / 1000);
      // Blazing fire aura behind GPU
      wobblyEllipse(ctx, 500, 445, 385, 290, "#F97316", 150, 16);
      wobblyEllipse(ctx, 500, 475, 340, 240, "#FACC15", 151, 14);
      // Chunky GPU body
      ctx.fillStyle = "#1E293B";
      ctx.strokeStyle = "#181520";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.roundRect(145, 335, 710, 355, 36);
      ctx.fill();
      ctx.stroke();
      // 2 Crazy fan eyes!
      derpyEye(ctx, 345, 485, 86, 22, -10, 152);
      derpyEye(ctx, 655, 485, 86, -22, 10, 153);
      // Angry furrowed brows
      wobblyLine(ctx, 250, 385, 445, 435, 22, "#EF4444", 154);
      wobblyLine(ctx, 750, 385, 555, 435, 22, "#EF4444", 155);
      // Roaring fang mouth!
      wobblyEllipse(ctx, 500, 625, 145, 52, "#991B1B", 156, 14);
      wobblyLine(ctx, 415, 605, 585, 605, 16, "#FFFFFF", 157);
      // Gold PCIe teeth at bottom
      ctx.fillStyle = "#FACC15";
      ctx.fillRect(265, 690, 380, 42);
      ctx.strokeRect(265, 690, 380, 42);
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
