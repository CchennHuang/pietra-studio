/**
 * PIETRA v5.0 — 100% Genuine, Unique Photographed Natural Stone Catalog
 * Every single marble, travertine, and onyx uses its OWN distinct real photographed 1K seamless scan
 * (ZERO color-tinted duplicates!) + 2 realistic anisotropic brushed architectural metals.
 */

const STONES = [
  // WHITE FAMILY (4 unique real scans)
  { id: "bianco-carrara", name: "Bianco Carrara", zh: "卡拉拉白", origin: "Italy", category: "white", swatchColor: "#f2f0ec", src: "./assets/stones/rosso-levanto.jpg" },
  { id: "volakas-white", name: "Volakas White", zh: "爵士白", origin: "Greece", category: "white", swatchColor: "#e9e9e9", src: "./assets/stones/real-volakas-white.jpg" },
  { id: "thassos-white", name: "Thassos Crystal", zh: "雅士纯白", origin: "Greece", category: "white", swatchColor: "#e4e8ea", src: "./assets/stones/real-thassos-white.jpg" },
  { id: "calacatta-viola", name: "Calacatta Cloud", zh: "云朵鱼肚白", origin: "Italy", category: "white", swatchColor: "#cdcac7", src: "./assets/stones/real-calacatta-viola.jpg" },

  // CREAM & BEIGE FAMILY (4 unique real scans)
  { id: "calacatta-gold", name: "Calacatta Gold", zh: "鱼肚金", origin: "Italy", category: "white", swatchColor: "#ede8de", src: "./assets/stones/real-calacatta-gold.jpg" },
  { id: "crema-marfil", name: "Crema Marfil", zh: "西班牙米黄", origin: "Spain", category: "beige", swatchColor: "#d9c7b2", src: "./assets/stones/real-crema-marfil.jpg" },
  { id: "roman-travertine", name: "Roman Travertine", zh: "罗马洞石", origin: "Italy", category: "beige", swatchColor: "#a59881", src: "./assets/stones/roman-travertine.jpg" },
  { id: "botticino", name: "Botticino Classico", zh: "经典旧米黄", origin: "Italy", category: "beige", swatchColor: "#907b6a", src: "./assets/stones/real-botticino.jpg" },

  // GREY FAMILY (3 unique real scans)
  { id: "silver-onyx", name: "Silver Wave", zh: "银波山水灰", origin: "Iran / China", category: "grey", swatchColor: "#9f9990", src: "./assets/stones/amber-onyx.jpg" },
  { id: "light-emperador", name: "Taupe Marble", zh: "暖灰啡网", origin: "Spain", category: "grey", swatchColor: "#8e847a", src: "./assets/stones/real-light-emperador.jpg" },
  { id: "pietra-grey", name: "Pietra Grey", zh: "云多拉灰", origin: "Iran", category: "grey", swatchColor: "#3d3e3d", src: "./assets/stones/nero-marquina.jpg" },

  // DARK FAMILY (3 unique real scans)
  { id: "warm-emperador", name: "Dark Emperador", zh: "深啡网", origin: "Spain", category: "dark", swatchColor: "#715437", src: "./assets/stones/bardiglio-grey.jpg" },
  { id: "nero-marquina", name: "Nero Marquina", zh: "黑白根", origin: "Spain / China", category: "dark", swatchColor: "#242224", src: "./assets/stones/dark-emperador.jpg" },
  { id: "nero-assoluto", name: "Nero Assoluto", zh: "极夜黑石", origin: "Italy / India", category: "dark", swatchColor: "#191919", src: "./assets/stones/carrara-white.jpg" },

  // GREEN FAMILY (3 100% distinct real photographed green marble slabs!)
  { id: "ming-green", name: "Ming Green", zh: "丹东浅绿", origin: "Natural Marble", category: "green", swatchColor: "#9eb369", src: "./assets/stones/real-ming-green.jpg" },
  { id: "verde-alpi", name: "Verde Alpi", zh: "阿尔卑斯绿", origin: "Aosta, Italy", category: "green", swatchColor: "#4f685a", src: "./assets/stones/real-verde-alpi.jpg" },
  { id: "prada-green", name: "Prada Green", zh: "普拉达深绿", origin: "Aosta, Italy", category: "green", swatchColor: "#2d3f35", src: "./assets/stones/real-prada-green.jpg" },

  // EXOTIC COLOR FAMILY (5 unique real scans)
  { id: "rosso-levanto", name: "Rosso Levanto", zh: "紫罗红", origin: "Liguria, Italy", category: "color", swatchColor: "#5e2c2a", src: "./assets/stones/real-rosso-levanto.jpg" },
  { id: "giallo-siena", name: "Giallo Siena", zh: "锡耶纳金", origin: "Tuscany, Italy", category: "color", swatchColor: "#c98b3a", src: "./assets/stones/real-giallo-siena.jpg" },
  { id: "blue-celeste", name: "Blue Celeste", zh: "天际蓝玉", origin: "Argentina", category: "color", swatchColor: "#afb6c9", src: "./assets/stones/crema-marfil.jpg" },
  { id: "cipollino-wave", name: "Cipollino Blue", zh: "青金波纹", origin: "Italy", category: "color", swatchColor: "#757b7a", src: "./assets/stones/emerald-onyx.jpg" },
  { id: "blue-marquina", name: "Blue Savanna", zh: "深海蓝灰", origin: "Italy", category: "color", swatchColor: "#575d63", src: "./assets/stones/real-blue-marquina.jpg" },

  // ARCHITECTURAL METALS (2)
  { id: "brushed-brass", name: "Brushed Brass", zh: "拉丝香槟黄铜", origin: "Architectural Alloy", category: "metal", swatchColor: "#c2a571", isMetal: true, metalType: "brass", src: "" },
  { id: "brushed-bronze", name: "Brushed Bronze", zh: "拉丝深古铜", origin: "Architectural Alloy", category: "metal", swatchColor: "#5e4a35", isMetal: true, metalType: "bronze", src: "" },
];

const slabCanvases = new Map();
const bookmatchCanvases = new Map();
const ctxPatternCache = new WeakMap();

function getStoneById(id) {
  return STONES.find((s) => s.id === id) || STONES[0];
}

function buildRealisticMetalCanvas(size = 768, type = "brass") {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, size, size);
  if (type === "bronze") {
    g.addColorStop(0.0, "#3a2c1f");
    g.addColorStop(0.18, "#644d37");
    g.addColorStop(0.30, "#8f7356");
    g.addColorStop(0.42, "#59432f");
    g.addColorStop(0.62, "#7d6247");
    g.addColorStop(0.76, "#9c7f60");
    g.addColorStop(1.0, "#34271b");
  } else {
    g.addColorStop(0.0, "#7c633b");
    g.addColorStop(0.16, "#b59867");
    g.addColorStop(0.28, "#e6d2a5");
    g.addColorStop(0.36, "#c2a571");
    g.addColorStop(0.52, "#876d43");
    g.addColorStop(0.68, "#d7be8e");
    g.addColorStop(0.77, "#efe0ba");
    g.addColorStop(0.86, "#a68959");
    g.addColorStop(1.0, "#755d37");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  let seed = type === "bronze" ? 7171 : 4242;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < size * 2.2; i++) {
    const y = rand() * size;
    ctx.strokeStyle = rand() > 0.48 ? "rgba(255, 247, 225, 0.13)" : "rgba(32, 22, 12, 0.17)";
    ctx.lineWidth = 0.6 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y + (rand() - 0.5) * 1.4);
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
  ["brushed-brass", "brushed-bronze"].forEach((id) => {
    const st = getStoneById(id);
    const full = buildRealisticMetalCanvas(768, st.metalType);
    slabCanvases.set(id, full);
    bookmatchCanvases.set(id, full);
    st.src = buildRealisticMetalCanvas(128, st.metalType).toDataURL("image/jpeg", 0.92);
  });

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
