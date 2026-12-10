/**
 * PIETRA v4.0 — Real Photographed Marble + Realistic Architectural Brushed Brass Engine
 * - 11 genuine photographed 1K seamless natural marble/travertine/onyx scans.
 * - 1 realistic multi-band specular anisotropic Brushed Architectural Brass texture (warm champagne-bronze gold, never flat yellow).
 * - Pre-cached CanvasPatterns per context for 0ms silky rendering.
 */

const STONES = [
  { id: "bianco-carrara", name: "Bianco Carrara", zh: "卡拉拉白", swatchColor: "#f3f2f0", src: "./assets/stones/rosso-levanto.jpg" },
  { id: "crema-marfil", name: "Crema Marfil", zh: "西班牙米黄", swatchColor: "#b1a295", src: "./assets/stones/verde-alpi.jpg" },
  { id: "roman-travertine", name: "Roman Travertine", zh: "罗马洞石", swatchColor: "#a59881", src: "./assets/stones/roman-travertine.jpg" },
  { id: "silver-onyx", name: "Silver Wave Onyx", zh: "银波玉石", swatchColor: "#9f9990", src: "./assets/stones/amber-onyx.jpg" },
  { id: "blue-celeste", name: "Blue Celeste", zh: "天际蓝玉", swatchColor: "#afb6c9", src: "./assets/stones/crema-marfil.jpg" },
  { id: "verde-alpi", name: "Verde Alpi", zh: "阿尔卑斯绿", swatchColor: "#6c7265", src: "./assets/stones/luxury-vein.jpg" },
  { id: "cipollino-wave", name: "Cipollino Blue", zh: "青金波纹", swatchColor: "#757b7a", src: "./assets/stones/emerald-onyx.jpg" },
  { id: "warm-emperador", name: "Warm Emperador", zh: "暖啡网", swatchColor: "#715437", src: "./assets/stones/bardiglio-grey.jpg" },
  { id: "pietra-grey", name: "Pietra Grey", zh: "云多拉灰", swatchColor: "#3d3e3d", src: "./assets/stones/nero-marquina.jpg" },
  { id: "nero-marquina", name: "Nero Marquina", zh: "黑白根", swatchColor: "#242224", src: "./assets/stones/dark-emperador.jpg" },
  { id: "nero-assoluto", name: "Nero Assoluto", zh: "极夜黑石", swatchColor: "#191919", src: "./assets/stones/carrara-white.jpg" },
  { id: "brushed-brass", name: "Brushed Brass", zh: "拉丝香槟黄铜", swatchColor: "#b89b6a", isMetal: true, src: "" },
];

const slabCanvases = new Map();
const bookmatchCanvases = new Map();
const ctxPatternCache = new WeakMap();

function getStoneById(id) {
  return STONES.find((s) => s.id === id) || STONES[0];
}

/**
 * Generates an ultra-realistic architectural brushed champagne-brass slab
 * with anisotropic hairline grain and metallic specular reflection bands.
 */
function buildRealisticBrushedBrassCanvas(size = 768) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  // Multi-stop metallic reflection gradient (warm bronze -> satin champagne -> specular highlight -> deep antique brass)
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0.0, "#7c633b");
  g.addColorStop(0.16, "#b59867");
  g.addColorStop(0.28, "#e6d2a5");
  g.addColorStop(0.36, "#c2a571");
  g.addColorStop(0.52, "#876d43");
  g.addColorStop(0.68, "#d7be8e");
  g.addColorStop(0.77, "#efe0ba");
  g.addColorStop(0.86, "#a68959");
  g.addColorStop(1.0, "#755d37");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Subtle cross-axis ambient reflection
  const g2 = ctx.createLinearGradient(size, 0, 0, size);
  g2.addColorStop(0, "rgba(255, 246, 224, 0.14)");
  g2.addColorStop(0.5, "rgba(40, 30, 14, 0.12)");
  g2.addColorStop(1, "rgba(255, 244, 215, 0.10)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, size, size);

  // Fine horizontal anisotropic brushed metal hairlines (deterministic)
  let seed = 4242;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < size * 2.2; i++) {
    const y = rand() * size;
    ctx.strokeStyle = rand() > 0.48 ? "rgba(255, 247, 225, 0.14)" : "rgba(48, 36, 18, 0.16)";
    ctx.lineWidth = 0.6 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y + (rand() - 0.5) * 1.5);
    ctx.stroke();
  }

  return c;
}

function buildBookmatchCanvas(srcCanvas) {
  const S = srcCanvas.width;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const half = S / 2;

  ctx.drawImage(srcCanvas, 0, 0, S, S, 0, 0, half, half);
  ctx.save(); ctx.translate(S, 0); ctx.scale(-1, 1); ctx.drawImage(srcCanvas, 0, 0, S, S, 0, 0, half, half); ctx.restore();
  ctx.save(); ctx.translate(0, S); ctx.scale(1, -1); ctx.drawImage(srcCanvas, 0, 0, S, S, 0, 0, half, half); ctx.restore();
  ctx.save(); ctx.translate(S, S); ctx.scale(-1, -1); ctx.drawImage(srcCanvas, 0, 0, S, S, 0, 0, half, half); ctx.restore();
  return c;
}

function preloadAllStones() {
  // Generate realistic brushed brass & expose its dataURL for puck UI
  const brassCanvas = buildRealisticBrushedBrassCanvas(768);
  slabCanvases.set("brushed-brass", brassCanvas);
  bookmatchCanvases.set("brushed-brass", brassCanvas);
  const brassThumb = buildRealisticBrushedBrassCanvas(128);
  getStoneById("brushed-brass").src = brassThumb.toDataURL("image/jpeg", 0.92);

  return Promise.all(
    STONES.filter((s) => !s.isMetal).map(
      (stone) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement("canvas");
            c.width = 768;
            c.height = 768;
            const ctx = c.getContext("2d");
            const minSide = Math.min(img.naturalWidth, img.naturalHeight);
            const sx = (img.naturalWidth - minSide) / 2;
            const sy = (img.naturalHeight - minSide) / 2;
            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 768, 768);
            slabCanvases.set(stone.id, c);
            bookmatchCanvases.set(stone.id, buildBookmatchCanvas(c));
            resolve(stone.id);
          };
          img.onerror = () => resolve(stone.id);
          img.src = stone.src;
        })
    )
  );
}

function getContinuousFill(ctx, stoneId, canvasSize, bookmatch = false) {
  let map = ctxPatternCache.get(ctx);
  if (!map) {
    map = new Map();
    ctxPatternCache.set(ctx, map);
  }
  const key = `${stoneId}_${canvasSize}_${bookmatch ? "bm" : "slab"}`;
  if (map.has(key)) return map.get(key);

  const src = bookmatch ? bookmatchCanvases.get(stoneId) : slabCanvases.get(stoneId);
  if (!src) return getStoneById(stoneId).swatchColor;

  const pat = ctx.createPattern(src, "repeat");
  if (pat && pat.setTransform) {
    const m = new DOMMatrix();
    const scale = canvasSize / src.width;
    m.scaleSelf(scale, scale);
    pat.setTransform(m);
  }
  map.set(key, pat);
  return pat;
}

window.StoneEngine = {
  STONES,
  getStoneById,
  preloadAllStones,
  getContinuousFill,
};
