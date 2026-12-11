/**
 * PIETRA v4.0 — Dual-Mode Stone Studio Controller
 * Mode 1: Blank Canvas (1/4-Quadrant Drag Geometric Elements + Freehand Draw Arc -> auto 4× mirror + seamless 3×3 tile!)
 * Mode 2: 10 Classic Presets (Live Parametric Sculpting + Direct Path2D Click/Drop Recoloring)
 */

const I18N = {
  en: {
    modeCreate: "Blank Canvas",
    modePresets: "10 Presets",
    viewSingle: "Canvas",
    viewRepeat: "3×3 Tile",
    viewRoom: "In-Room",
    spSalon: "Living Salon",
    spFoyer: "Grand Foyer",
    spBath: "Primary Bath",
    spLobby: "Boutique Lobby",
    btnGenSpace: "✦ Generate Space",
    btnDlRoom: "Save",
    aiBadgeDemo: "ADAPTIVE AI SPACE",
    aiGenerating: "Designing bespoke architectural space around your marble pattern…",
    apiKicker: "LIVE AI SPACE RENDERING",
    apiTitle: "Connect Gemini Image / Proxy",
    apiSub: "Enter a Gemini API Key (saved only in your browser) or your Cloudflare Worker proxy URL to generate live, adaptive architectural spaces from any pattern you create.",
    btnSaveApi: "Save & Generate Now",
    btnCopyPrompt: "Copy Architectural Prompt for Flow / Midjourney",
    btnExport: "Export Texture",
    btnMakeReal: "Make it real",
    lblCreateTools: "CREATE TOOL",
    ctoolMove: "↖ Place / Move",
    ctoolCurve: "〰 Draw Arc",
    lblElements: "DRAG ELEMENTS",
    lblSnap: "ALIGNMENT & SNAP",
    snapEdge: "Corner / Edge",
    snapDiag: "45° Diagonal",
    lblSelectedEl: "SELECTED PIECE",
    btnDelete: "Delete",
    alignCorner: "Corner",
    alignDiag: "Diagonal",
    alignCenter: "Center",
    catAll: "All (24)",
    catWhite: "White",
    catBeige: "Beige",
    catGrey: "Grey",
    catDark: "Dark",
    catGreen: "Green",
    catColor: "Exotic",
    catMetal: "Metal",
    lblElSize: "Size / Stroke",
    lblElRot: "Rotation",
    btnStarter: "✦ Auto Sketch",
    btnClear: "Clear Slab",
    lblForms: "10 CLASSIC PRESETS",
    lblSculpt: "SCULPT PATTERN",
    lblRays: "Points / Density",
    lblCurve: "Geometric ↔ Floral",
    lblScale: "Proportion",
    lblBorder: "BORDER FRAME",
    bNone: "None",
    bBrass: "Brass",
    bDouble: "Frame",
    blankCueText: "Drag a geometric piece into one corner — or switch to Draw Arc — to mirror 4× automatically",
    hintCreate: "Drag elements into any corner (auto-mirrors 4×) · Drag real marble pucks onto pieces · Try 3×3 Tile for full floor repeat",
    hintPresets: "Click or drop a real marble onto any part of the pattern · Sculpt shape on the left · Space to remix",
    btnSurprise: "✦ Surprise Me",
    lblVeining: "MARBLE VEINING",
    veinSlab: "Continuous",
    veinBook: "Bookmatch",
    lblSurface: "SURFACE",
    finHoned: "Honed",
    finPolished: "Polished",
    lblJoint: "INLAY SEAM",
    lblActiveLayers: "PATTERN LAYERS",
    lblPresets: "QUICK MOODS",
    expKicker: "MATERIAL TEXTURE",
    expTitle: "Export for 3D Rendering",
    expSub: "Seamless high-resolution real marble textures ready for SketchUp, Rhino, Blender, 3ds Max, and D5.",
    btnDlSeamless: "Download Seamless PNG (Free)",
    btnDlPbr: "Download PBR Pack",
    realKicker: "FROM PIXELS TO REAL STONE",
    realTitle: "Turn your pattern into real marble.",
    realSub: "Hold your exact composition in natural light. We cut and hand-finish real stone samples or full-scale modular panels directly from your pattern.",
    choiceSwatch: "Real Stone Swatch Box",
    choiceSwatchDesc: "10×10cm hand-honed slices of the exact natural stones in your canvas. Ships in 5–7 days.",
    choiceTile: "Custom Inlaid Sample Tile (30×30cm)",
    choiceTileDesc: "Your exact pattern cut and inlaid in real marble as a presentation board. Credited toward project orders.",
    choiceCad: "Project Shop CAD & Quote",
    choiceCadDesc: "Send dimensions for precision CAD drawings, dry-lay approval & numbered modular delivery.",
    btnRealSubmit: "Continue — $49 Sample Box",
  },
  zh: {
    modeCreate: "空白画布共创",
    modePresets: "10 套经典母版",
    viewSingle: "单幅画布",
    viewRepeat: "3×3 通铺",
    viewRoom: "实景效果",
    spSalon: "豪宅客厅",
    spFoyer: "挑高玄关",
    spBath: "顶奢卫浴",
    spLobby: "商业大堂",
    btnGenSpace: "✦ 生成专属实景",
    btnDlRoom: "保存",
    aiBadgeDemo: "AI 自适应实景空间",
    aiGenerating: "正在根据你的大理石图案与色系智能设计实景空间…",
    apiKicker: "实时 AI 实景大片引擎",
    apiTitle: "接入 Gemini 生图 API / 代理",
    apiSub: "填入 Gemini API Key（仅存于本地浏览器）或你的 Cloudflare Worker 代理地址，即可把画布里设计的任意图案实时生成杂志级实景大片。",
    btnSaveApi: "保存并立即生成实景",
    btnCopyPrompt: "复制建筑提示词（可直接粘贴至 Flow / Midjourney）",
    btnExport: "导出贴图",
    btnMakeReal: "做成实物",
    lblCreateTools: "创作工具",
    ctoolMove: "↖ 拖放 / 移动",
    ctoolCurve: "〰 自由画弧线",
    lblElements: "拖拽几何元素",
    lblSnap: "对齐与磁吸",
    snapEdge: "角 / 边吸附",
    snapDiag: "45° 对角线",
    lblSelectedEl: "选中元素微调",
    btnDelete: "删除",
    alignCorner: "贴角",
    alignDiag: "对角居中",
    alignCenter: "居中",
    catAll: "全部 (24)",
    catWhite: "白色系",
    catBeige: "米黄/洞石",
    catGrey: "高级灰",
    catDark: "深黑/啡",
    catGreen: "绿色系",
    catColor: "彩色奢石",
    catMetal: "金属嵌条",
    lblElSize: "大小 / 线宽",
    lblElRot: "旋转角度",
    btnStarter: "✦ 一键起稿",
    btnClear: "清空画布",
    lblForms: "10 套经典拼花",
    lblSculpt: "实时雕刻图案",
    lblRays: "瓣数 / 密度",
    lblCurve: "几何直线 ↔ 柔美花瓣",
    lblScale: "图案占比",
    lblBorder: "外框波导",
    bNone: "无框",
    bBrass: "黄铜边",
    bDouble: "双层框",
    blankCueText: "把左侧小几何元素拖进任意一角，或切换「自由画弧线」随手一划，自动四向镜像成完整拼花",
    hintCreate: "拖元素进一角自动四向对称 · 拖底部真实大理石到元素或底板换材 · 切「3×3 通铺」看整片连贯大地面",
    hintPresets: "直接点击或拖拽底部真实大理石到画布任意区域换材 · 左侧滑块实时捏形 · 空格随机灵感",
    btnSurprise: "✦ 随机灵感",
    lblVeining: "大理石连纹",
    veinSlab: "整板连纹",
    veinBook: "镜像对纹",
    lblSurface: "表面质感",
    finHoned: "柔光哑面",
    finPolished: "高光抛面",
    lblJoint: "拼缝细腻度",
    lblActiveLayers: "图案分层",
    lblPresets: "氛围配色",
    expKicker: "3D 渲染材质贴图",
    expTitle: "导出无缝真实石材贴图",
    expSub: "基于真实天然大理石扫描纹理，直接拖进 SketchUp、Rhino、Blender、3ds Max、D5 渲染。",
    btnDlSeamless: "免费下载无缝 PNG 贴图",
    btnDlPbr: "下载 PBR 三件套",
    realKicker: "从屏幕走向真实大理石",
    realTitle: "把你设计的图案做成实体石材",
    realSub: "喜欢你刚刚调出来的效果？我们可以把这块图案切成真实天然大理石小样寄给你，或按尺寸深化 CAD 落地交付。",
    choiceSwatch: "真实石材切片小样盒",
    choiceSwatchDesc: "把你画布里用到的天然石材切成 10×10cm 实体切片打包寄出，5–7 天直达。",
    choiceTile: "定制图案实体样板块 (30×30cm)",
    choiceTileDesc: "按你刚刚设计的 Pattern 真实水刀嵌花制作一块实体样板，大单全额抵扣。",
    choiceCad: "深化 CAD 与项目报价",
    choiceCadDesc: "提交项目尺寸，获取专业深化 CAD 图纸、预排版确认与编号木箱直发。",
    btnRealSubmit: "继续 — $49 石材小样盒",
  },
};

const QUICK_MOODS = [
  {
    name: "Milanese Green",
    zh: "米兰绿意",
    zones: { field: "bianco-carrara", outer: "nero-marquina", primary: "verde-alpi", secondary: "crema-marfil", accent: "brushed-brass" },
  },
  {
    name: "Roman Travertine",
    zh: "罗马暖洞",
    zones: { field: "roman-travertine", outer: "warm-emperador", primary: "botticino", secondary: "light-emperador", accent: "brushed-bronze" },
  },
  {
    name: "Palazzo Viola",
    zh: "宝格丽紫韵",
    zones: { field: "calacatta-gold", outer: "rosso-levanto", primary: "calacatta-viola", secondary: "crema-marfil", accent: "brushed-brass" },
  },
  {
    name: "SoHo Noir",
    zh: "纽约黑金",
    zones: { field: "thassos-white", outer: "nero-assoluto", primary: "nero-marquina", secondary: "pietra-grey", accent: "brushed-brass" },
  },
  {
    name: "Venetian Rosso",
    zh: "威尼斯酒红",
    zones: { field: "crema-marfil", outer: "rosso-levanto", primary: "prada-green", secondary: "giallo-siena", accent: "brushed-brass" },
  },
  {
    name: "Nordic Cloud",
    zh: "北欧冷灰",
    zones: { field: "volakas-white", outer: "pietra-grey", primary: "blue-celeste", secondary: "silver-onyx", accent: "brushed-bronze" },
  },
  {
    name: "Parisian Jade",
    zh: "巴黎翡翠",
    zones: { field: "bianco-carrara", outer: "prada-green", primary: "ming-green", secondary: "verde-alpi", accent: "brushed-brass" },
  },
  {
    name: "Desert Gold",
    zh: "中东鎏金",
    zones: { field: "botticino", outer: "warm-emperador", primary: "giallo-siena", secondary: "light-emperador", accent: "brushed-brass" },
  },
];

// 8 Museum-Grade Architectural 4-Way Symmetric Auto Sketch Compositions
// Modeled on real iconic luxury floors (Ritz Paris Cabochon, Villa Necchi Portaluppi,
// New Ravenna Trellis, Artistic Tile Interlace, Kelly Wearstler Graphic, Venetian Palazzo).
// Strictly follows the 2-stone + 1-metal architectural restraint rule.
const AUTO_SKETCHES = [
  // 1. Parisian Cabochon (Ritz Paris / Haussmann classic octagon & diamond)
  (z) => [
    { kind: "shape", shape: "triangle", x: 0.0, y: 0.0, size: 0.15, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.28, y: 0.04, size: 0.12, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "strip", x: 0.04, y: 0.28, size: 0.12, rot: 90, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.075, rot: 0, stoneId: z.outer },
  ],
  // 2. Portaluppi Villa Necchi (Milanese rationalist coffered frame + nested diamond)
  (z) => [
    { kind: "shape", shape: "strip", x: 0.27, y: 0.09, size: 0.16, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.09, y: 0.27, size: 0.16, rot: 90, stoneId: z.outer },
    { kind: "shape", shape: "diamond", x: 0.09, y: 0.09, size: 0.055, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.21, rot: 0, stoneId: z.primary },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.11, rot: 0, stoneId: z.field },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.055, rot: 0, stoneId: z.accent },
  ],
  // 3. Venetian Trellis (New Ravenna style seamless ogee/circle waterjet lattice)
  (z) => [
    { kind: "curve", arc: { p0: { x: 0.0, y: 0.5 }, ctrl: { x: 0.26, y: 0.26 }, p1: { x: 0.5, y: 0.0 } }, width: 0.024, stoneId: z.primary },
    { kind: "curve", arc: { p0: { x: 0.0, y: 0.38 }, ctrl: { x: 0.20, y: 0.20 }, p1: { x: 0.38, y: 0.0 } }, width: 0.011, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.0, y: 0.0, size: 0.085, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.095, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "circle", x: 0.5, y: 0.5, size: 0.042, rot: 0, stoneId: z.accent },
  ],
  // 4. Palladio Star & Circle (Classic Italian foyer medallion, perfect circles in 3x3)
  (z) => [
    { kind: "shape", shape: "arc", x: 0.0, y: 0.0, size: 0.14, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "petal", x: 0.34, y: 0.34, size: 0.125, rot: -45, stoneId: z.primary },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.22, size: 0.065, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "circle", x: 0.5, y: 0.5, size: 0.08, rot: 0, stoneId: z.accent },
  ],
  // 5. Milanese Octagon & Cross (Crisp corner wedges + architectural stone cross + brass center)
  (z) => [
    { kind: "shape", shape: "triangle", x: 0.0, y: 0.0, size: 0.16, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.5, y: 0.34, size: 0.12, rot: 90, stoneId: z.primary },
    { kind: "shape", shape: "strip", x: 0.34, y: 0.5, size: 0.12, rot: 0, stoneId: z.primary },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.085, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.042, rot: 0, stoneId: z.accent },
  ],
  // 6. Savoy Hotel Double-Frame (Ultra-restrained luxury lobby border + fine brass line)
  (z) => [
    { kind: "shape", shape: "strip", x: 0.26, y: 0.075, size: 0.17, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.075, y: 0.26, size: 0.17, rot: 90, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.27, y: 0.145, size: 0.14, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "strip", x: 0.145, y: 0.27, size: 0.14, rot: 90, stoneId: z.accent },
    { kind: "shape", shape: "circle", x: 0.075, y: 0.075, size: 0.045, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.13, rot: 0, stoneId: z.primary },
  ],
  // 7. Kelly Wearstler Graphic (Bold architectural diagonals + crisp brass ring)
  (z) => [
    { kind: "shape", shape: "triangle", x: 0.0, y: 0.0, size: 0.16, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "strip", x: 0.24, y: 0.24, size: 0.15, rot: 45, stoneId: z.primary },
    { kind: "shape", shape: "ring", x: 0.5, y: 0.5, size: 0.17, rot: 0, stoneId: z.outer },
    { kind: "shape", shape: "circle", x: 0.5, y: 0.5, size: 0.07, rot: 0, stoneId: z.accent },
  ],
  // 8. Florentine Quatrefoil (Architectural arched cloister motif)
  (z) => [
    { kind: "shape", shape: "arc", x: 0.0, y: 0.0, size: 0.12, rot: 0, stoneId: z.primary },
    { kind: "curve", arc: { p0: { x: 0.5, y: 0.14 }, ctrl: { x: 0.14, y: 0.14 }, p1: { x: 0.14, y: 0.5 } }, width: 0.022, stoneId: z.outer },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.14, size: 0.055, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.14, y: 0.5, size: 0.055, rot: 0, stoneId: z.accent },
    { kind: "shape", shape: "diamond", x: 0.5, y: 0.5, size: 0.12, rot: 0, stoneId: z.primary },
    { kind: "shape", shape: "circle", x: 0.5, y: 0.5, size: 0.048, rot: 0, stoneId: z.accent },
  ],
];
let autoSketchCursor = 0;

let nextElId = 1;

const state = {
  lang: "en",
  mode: "create", // 'create' (Blank Canvas) | 'presets' (10 Classic Presets)
  view: "single", // 'single' | 'repeat' | 'tilt'
  createTool: "move", // 'move' | 'curve'
  bookmatch: false,
  finish: "honed",
  seamLevel: 1,
  selectedStoneId: "verde-alpi",
  stoneCategory: "all",
  edgeSnap: true,
  diagSnap: true,
  snapBadge: null,
  spaceType: "salon", // 'salon' | 'foyer' | 'bath' | 'lobby'
  generatedRoomDataUrl: null,

  // Mode 1: Blank Canvas state (starts genuinely blank!)
  blank: {
    baseStone: "bianco-carrara",
    elements: [],
    selectedElementId: null,
    hoverElementId: null,
  },

  // Mode 2: 10 Presets state
  preset: {
    archId: "rosette",
    params: { rays: 8, curve: 0.45, scale: 0.92 },
    borderStyle: "none",
    activeZoneKey: "primary",
    hoverZoneKey: null,
    zones: {
      field: "bianco-carrara",
      outer: "nero-marquina",
      primary: "verde-alpi",
      secondary: "crema-marfil",
      accent: "brushed-brass",
    },
    currentRegions: [],
  },

  history: [],
};

let renderScheduled = false;
const offscreenBase = document.createElement("canvas");
offscreenBase.width = 900;
offscreenBase.height = 900;

function scheduleRender() {
  if (renderScheduled) return;
  renderScheduled = true;
  requestAnimationFrame(() => {
    renderScheduled = false;
    drawMain();
  });
}

function renderActiveSingle(canvas, showGuides = true) {
  if (state.mode === "create") {
    window.PatternEngine.renderBlankComposer(
      canvas,
      {
        baseStone: state.blank.baseStone,
        elements: state.blank.elements,
        selectedElementId: state.blank.selectedElementId,
        bookmatch: state.bookmatch,
        finish: state.finish,
        seamLevel: state.seamLevel,
        diagSnap: state.diagSnap,
      },
      { showGuides, hoverElementId: state.blank.hoverElementId, snapBadge: state.snapBadge }
    );
  } else {
    state.preset.currentRegions = window.PatternEngine.renderSculptedPattern(
      canvas,
      {
        archId: state.preset.archId,
        params: state.preset.params,
        borderStyle: state.preset.borderStyle,
        zones: state.preset.zones,
        bookmatch: state.bookmatch,
        finish: state.finish,
        seamLevel: state.seamLevel,
      },
      showGuides ? state.preset.hoverZoneKey : null
    );
  }
}

function drawMain() {
  const main = document.getElementById("mainCanvas");
  const cue = document.getElementById("blankCue");
  const aiStage = document.getElementById("aiRoomStage");
  const frame = document.getElementById("slabFrame");
  const isRoom = state.view === "room";

  aiStage.classList.toggle("hidden", !isRoom);
  frame.classList.remove("room-wide");
  frame.classList.toggle("room-landscape", isRoom);
  cue.classList.toggle("hidden", isRoom || !(state.mode === "create" && state.blank.elements.length === 0 && state.view === "single"));

  if (isRoom) {
    // Keep live pattern thumbnail & material list synced inside AI Space chip
    renderActiveSingle(offscreenBase, false);
    const mini = document.getElementById("aiPatternMini");
    if (mini) mini.getContext("2d").drawImage(offscreenBase, 0, 0, mini.width, mini.height);
    const stonesTxt = getUniqueActiveStones()
      .slice(0, 4)
      .map((s) => (state.lang === "zh" ? s.zh : s.name))
      .join(" · ");
    const sumEl = document.getElementById("aiStoneSummary");
    if (sumEl) sumEl.textContent = stonesTxt;
    return;
  }

  if (main.width !== 900 || main.height !== 900) {
    main.width = 900;
    main.height = 900;
  }

  if (state.view === "repeat") {
    renderActiveSingle(offscreenBase, false);
    const ctx = main.getContext("2d");
    const S = main.width;
    const tile = S / 3;
    ctx.clearRect(0, 0, S, S);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.drawImage(offscreenBase, c * tile, r * tile, tile, tile);
      }
    }
  } else {
    renderActiveSingle(main, state.view === "single");
  }
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

function pushHistory() {
  state.history.push(
    JSON.stringify({
      blank: { baseStone: state.blank.baseStone, elements: state.blank.elements },
      preset: {
        archId: state.preset.archId,
        params: { ...state.preset.params },
        zones: { ...state.preset.zones },
        borderStyle: state.preset.borderStyle,
      },
    })
  );
  if (state.history.length > 35) state.history.shift();
}

function undo() {
  if (!state.history.length) return;
  const snap = JSON.parse(state.history.pop());
  state.blank.baseStone = snap.blank.baseStone;
  state.blank.elements = snap.blank.elements;
  state.blank.selectedElementId = null;
  state.preset.archId = snap.preset.archId;
  state.preset.params = snap.preset.params;
  state.preset.zones = snap.preset.zones;
  state.preset.borderStyle = snap.preset.borderStyle;
  syncAllUI();
  showToast(state.lang === "zh" ? "已撤销" : "Undone");
}

function getUniqueActiveStones() {
  let ids = [];
  if (state.mode === "create") {
    ids.push(state.blank.baseStone);
    state.blank.elements.forEach((e) => ids.push(e.stoneId));
  } else {
    ids = Object.values(state.preset.zones);
  }
  return [...new Set(ids)].map((id) => window.StoneEngine.getStoneById(id));
}

function computePatternId() {
  const pre = state.mode === "create" ? "DIY" : state.preset.archId.slice(0, 3).toUpperCase();
  const sig =
    state.mode === "create"
      ? state.blank.baseStone + JSON.stringify(state.blank.elements)
      : state.preset.archId + JSON.stringify(state.preset.zones) + state.preset.params.rays;
  let h = 0;
  for (let i = 0; i < sig.length; i++) h = (h * 31 + sig.charCodeAt(i)) % 9973;
  return `PA-${pre}-${String(Math.abs(h)).padStart(4, "0")}`;
}

/* =========================================================
   UI BUILDERS
   ========================================================= */

function renderElementPalette() {
  const grid = document.getElementById("elementPalette");
  grid.innerHTML = "";

  window.PatternEngine.CREATE_ELEMENTS.forEach((def) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "element-tile";
    tile.innerHTML = `${def.svg}<span>${state.lang === "zh" ? def.zh : def.name}</span>`;

    // Click to place smartly (corner-anchored shapes snap cleanly to corner (0,0)!)
    tile.addEventListener("click", () => {
      pushHistory();
      const isCorner = !!def.cornerAnchored;
      const offset = (state.blank.elements.length % 4) * 0.06;
      const pos = isCorner ? 0.0 : Math.min(0.42, 0.2 + offset);
      const el = {
        id: `el_${nextElId++}`,
        kind: "shape",
        shape: def.id,
        x: pos,
        y: pos,
        size: def.id === "strip" ? 0.16 : 0.13,
        rot: 0,
        stoneId: def.id === "strip" ? "brushed-brass" : state.selectedStoneId,
      };
      state.blank.elements.push(el);
      state.blank.selectedElementId = el.id;
      setCreateTool("move");
      syncAllUI();
    });

    // Drag & Drop from left rail right onto ANY corner of the blank canvas!
    tile.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const sx = e.clientX, sy = e.clientY;
      let dragging = false;
      const ghost = document.getElementById("elDragGhost");
      const canvas = document.getElementById("mainCanvas");
      const frame = document.getElementById("slabFrame");

      const onMove = (ev) => {
        if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
          dragging = true;
          ghost.innerHTML = def.svg;
          ghost.classList.remove("hidden");
        }
        if (!dragging) return;
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
        const rect = canvas.getBoundingClientRect();
        const inside = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
        frame.classList.toggle("drag-target", inside);
      };

      const onUp = (ev) => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (!dragging) return;
        ghost.classList.add("hidden");
        frame.classList.remove("drag-target");
        const rect = canvas.getBoundingClientRect();
        const inside = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
        if (inside) {
          let nx = (ev.clientX - rect.left) / rect.width;
          let ny = (ev.clientY - rect.top) / rect.height;
          // Fold into 1/4 quadrant and apply user-controlled snap settings
          if (nx > 0.5) nx = 1 - nx;
          if (ny > 0.5) ny = 1 - ny;
          const snapped = applySmartSnap(nx, ny, !!def.cornerAnchored);
          nx = snapped.x;
          ny = snapped.y;

          pushHistory();
          const el = {
            id: `el_${nextElId++}`,
            kind: "shape",
            shape: def.id,
            x: nx,
            y: ny,
            size: def.id === "strip" ? 0.16 : 0.13,
            rot: 0,
            stoneId: def.id === "strip" ? "brushed-brass" : state.selectedStoneId,
          };
          state.blank.elements.push(el);
          state.blank.selectedElementId = el.id;
          setCreateTool("move");
          syncAllUI();
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    grid.appendChild(tile);
  });
}

function renderSelectedElPanel() {
  const panel = document.getElementById("selectedElPanel");
  const el = state.blank.elements.find((x) => x.id === state.blank.selectedElementId);
  if (state.mode !== "create" || !el) {
    panel.classList.add("hidden");
    return;
  }
  panel.classList.remove("hidden");
  const sizePct = Math.round((el.kind === "curve" ? (el.width || 0.022) * 400 : (el.size || 0.13) * 100));
  document.getElementById("elSizeSlider").value = Math.min(32, Math.max(4, sizePct));
  document.getElementById("elSizeVal").textContent = `${sizePct}%`;
  const rotRow = document.getElementById("elRotRow");
  rotRow.classList.toggle("hidden", el.kind === "curve");
  document.getElementById("elRotSlider").value = el.rot || 0;
  document.getElementById("elRotVal").textContent = `${el.rot || 0}°`;
}

function renderArchGrid() {
  const el = document.getElementById("archGrid");
  el.innerHTML = "";
  window.PatternEngine.ARCHITECTURES.forEach((arch) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `motif-card ${state.preset.archId === arch.id ? "active" : ""}`;
    const c = document.createElement("canvas");
    c.width = 140;
    c.height = 140;
    window.PatternEngine.renderSculptedPattern(c, {
      archId: arch.id,
      params: state.preset.params,
      borderStyle: "none",
      zones: state.preset.zones,
      bookmatch: false,
      finish: "honed",
      seamLevel: 1,
    });
    const sp = document.createElement("span");
    sp.textContent = state.lang === "zh" ? arch.zh : arch.name;
    btn.appendChild(c);
    btn.appendChild(sp);
    btn.addEventListener("click", () => {
      pushHistory();
      state.preset.archId = arch.id;
      syncAllUI();
    });
    el.appendChild(btn);
  });
}

function renderActiveLayers() {
  const el = document.getElementById("activeLayersList");
  el.innerHTML = "";

  if (state.mode === "create") {
    // Base slab row
    const baseStone = window.StoneEngine.getStoneById(state.blank.baseStone);
    const baseBtn = document.createElement("button");
    baseBtn.type = "button";
    baseBtn.className = `layer-row ${state.blank.selectedElementId === null ? "active" : ""}`;
    baseBtn.innerHTML = `
      <span class="layer-dot" style="background-image:url('${baseStone.src}')"></span>
      <div class="layer-info">
        <span class="layer-role">${state.lang === "zh" ? "整板底石" : "Base Marble Slab"}</span>
        <span class="layer-stone">${state.lang === "zh" ? baseStone.zh : baseStone.name}</span>
      </div>
    `;
    baseBtn.addEventListener("click", () => {
      state.blank.selectedElementId = null;
      state.selectedStoneId = state.blank.baseStone;
      syncAllUI();
    });
    el.appendChild(baseBtn);

    // Placed element layers
    state.blank.elements.forEach((item, idx) => {
      const stone = window.StoneEngine.getStoneById(item.stoneId);
      const def = window.PatternEngine.CREATE_ELEMENTS.find((d) => d.id === item.shape);
      const label =
        item.kind === "curve"
          ? state.lang === "zh"
            ? `手绘弧线 #${idx + 1}`
            : `Drawn Arc #${idx + 1}`
          : state.lang === "zh"
          ? `${def?.zh || "元素"} #${idx + 1}`
          : `${def?.name || "Piece"} #${idx + 1}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `layer-row ${state.blank.selectedElementId === item.id ? "active" : ""}`;
      btn.innerHTML = `
        <span class="layer-dot" style="background-image:url('${stone.src}')"></span>
        <div class="layer-info">
          <span class="layer-role">${label}</span>
          <span class="layer-stone">${state.lang === "zh" ? stone.zh : stone.name}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        state.blank.selectedElementId = item.id;
        state.selectedStoneId = item.stoneId;
        syncAllUI();
      });
      el.appendChild(btn);
    });
    return;
  }

  // Presets mode layers
  const arch = window.PatternEngine.ARCHITECTURES.find((a) => a.id === state.preset.archId) || window.PatternEngine.ARCHITECTURES[0];
  arch.zones.forEach((z) => {
    const stone = window.StoneEngine.getStoneById(state.preset.zones[z.key]);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `layer-row ${state.preset.activeZoneKey === z.key ? "active" : ""}`;
    btn.innerHTML = `
      <span class="layer-dot" style="background-image:url('${stone.src}')"></span>
      <div class="layer-info">
        <span class="layer-role">${state.lang === "zh" ? z.zh : z.name}</span>
        <span class="layer-stone">${state.lang === "zh" ? stone.zh : stone.name}</span>
      </div>
    `;
    btn.addEventListener("mouseenter", () => { state.preset.hoverZoneKey = z.key; scheduleRender(); });
    btn.addEventListener("mouseleave", () => { state.preset.hoverZoneKey = null; scheduleRender(); });
    btn.addEventListener("click", () => {
      state.preset.activeZoneKey = z.key;
      state.selectedStoneId = stone.id;
      syncAllUI();
    });
    el.appendChild(btn);
  });
}

function renderQuickMoods() {
  const el = document.getElementById("moodList");
  el.innerHTML = "";
  QUICK_MOODS.forEach((mood) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mood-btn";
    const dots = Object.values(mood.zones)
      .slice(0, 4)
      .map((id) => `<i style="background:${window.StoneEngine.getStoneById(id).swatchColor}"></i>`)
      .join("");
    btn.innerHTML = `<span>${state.lang === "zh" ? mood.zh : mood.name}</span><span class="mood-dots">${dots}</span>`;
    btn.addEventListener("click", () => {
      pushHistory();
      if (state.mode === "create") {
        state.blank.baseStone = mood.zones.field;
        const pal = [mood.zones.primary, mood.zones.outer, mood.zones.accent, mood.zones.secondary];
        state.blank.elements.forEach((e, i) => (e.stoneId = pal[i % pal.length]));
        state.selectedStoneId = mood.zones.primary;
      } else {
        state.preset.zones = { ...mood.zones };
        state.selectedStoneId = state.preset.zones[state.preset.activeZoneKey];
      }
      syncAllUI();
    });
    el.appendChild(btn);
  });
}

function renderStoneDock() {
  const dock = document.getElementById("stoneDock");
  dock.innerHTML = "";

  window.StoneEngine.STONES.filter((s) => state.stoneCategory === "all" || s.category === state.stoneCategory).forEach((stone) => {
    const puck = document.createElement("button");
    puck.type = "button";
    puck.className = `stone-puck ${state.selectedStoneId === stone.id ? "selected" : ""}`;
    puck.style.backgroundImage = `url('${stone.src}')`;
    puck.setAttribute("data-label", state.lang === "zh" ? stone.zh : stone.name);

    // Click: set active marble (in Draw Arc mode, sets brush color for next arc without overwriting previous arc)
    puck.addEventListener("click", () => {
      state.selectedStoneId = stone.id;
      if (state.mode === "create") {
        if (state.createTool !== "curve") {
          pushHistory();
          const sel = state.blank.elements.find((x) => x.id === state.blank.selectedElementId);
          if (sel) sel.stoneId = stone.id;
          else state.blank.baseStone = stone.id;
        }
      } else {
        pushHistory();
        state.preset.zones[state.preset.activeZoneKey] = stone.id;
      }
      syncAllUI();
    });

    // Tactile Drag & Drop right onto ANY piece or background slab!
    puck.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const sx = e.clientX, sy = e.clientY;
      let dragging = false;
      const ghost = document.getElementById("dragGhost");
      const frame = document.getElementById("slabFrame");
      const canvas = document.getElementById("mainCanvas");

      const onMove = (ev) => {
        if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
          dragging = true;
          ghost.style.backgroundImage = `url('${stone.src}')`;
          ghost.classList.remove("hidden");
        }
        if (!dragging) return;
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
        const rect = canvas.getBoundingClientRect();
        const inside = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
        frame.classList.toggle("drag-target", inside);
      };

      const onUp = (ev) => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (!dragging) return;
        ghost.classList.add("hidden");
        frame.classList.remove("drag-target");
        const rect = canvas.getBoundingClientRect();
        const inside = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
        if (inside) {
          const nx = (ev.clientX - rect.left) / rect.width;
          const ny = (ev.clientY - rect.top) / rect.height;
          pushHistory();
          state.selectedStoneId = stone.id;
          if (state.mode === "create") {
            const hit = window.PatternEngine.hitTestBlankElement(state.blank.elements, nx, ny);
            if (hit) {
              hit.stoneId = stone.id;
              state.blank.selectedElementId = hit.id;
            } else {
              state.blank.baseStone = stone.id;
              state.blank.selectedElementId = null;
            }
          } else {
            const hit = window.PatternEngine.hitTestRegion(canvas, state.preset.currentRegions, nx * canvas.width, ny * canvas.height);
            state.preset.activeZoneKey = hit;
            state.preset.zones[hit] = stone.id;
          }
          syncAllUI();
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    dock.appendChild(puck);
  });
}

function setCreateTool(tool) {
  state.createTool = tool;
  document.querySelectorAll("#createToolGroup .mini-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.ctool === tool);
  });
  document.getElementById("mainCanvas").style.cursor = tool === "curve" && state.mode === "create" ? "crosshair" : "pointer";
}

function applySmartSnap(x, y, isCornerAnchored = false) {
  let sx = x, sy = y, snapped = false;
  if (state.edgeSnap) {
    const cornerThresh = isCornerAnchored ? 0.09 : 0.045;
    if (sx < cornerThresh && sy < cornerThresh) {
      return { x: 0, y: 0, snapped: true };
    }
    if (sx < 0.035) { sx = 0; snapped = true; }
    if (sy < 0.035) { sy = 0; snapped = true; }
    if (Math.abs(sx - 0.5) < 0.035) { sx = 0.5; snapped = true; }
    if (Math.abs(sy - 0.5) < 0.035) { sy = 0.5; snapped = true; }
  }
  if (state.diagSnap && Math.abs(sx - sy) < 0.035) {
    const avg = (sx + sy) / 2;
    sx = avg;
    sy = avg;
    snapped = true;
  }
  return { x: sx, y: sy, snapped };
}

function autoSketchBlank() {
  pushHistory();
  const mood = QUICK_MOODS[autoSketchCursor % QUICK_MOODS.length];
  const sketchFn = AUTO_SKETCHES[autoSketchCursor % AUTO_SKETCHES.length];
  autoSketchCursor++;

  state.blank.baseStone = mood.zones.field;
  const rawEls = sketchFn(mood.zones);
  state.blank.elements = rawEls.map((item) => ({
    id: `el_${nextElId++}`,
    ...item,
  }));
  state.blank.selectedElementId = state.blank.elements[0]?.id || null;
  state.selectedStoneId = mood.zones.primary;
  syncAllUI();
}

function surpriseRemix() {
  if (state.mode === "create") {
    autoSketchBlank();
    return;
  }
  pushHistory();
  const archs = window.PatternEngine.ARCHITECTURES;
  state.preset.archId = archs[Math.floor(Math.random() * archs.length)].id;
  state.preset.params.rays = [4, 6, 8, 10, 12, 16][Math.floor(Math.random() * 6)];
  state.preset.params.curve = +Math.random().toFixed(2);
  state.preset.params.scale = +(0.78 + Math.random() * 0.22).toFixed(2);
  const mood = QUICK_MOODS[Math.floor(Math.random() * QUICK_MOODS.length)];
  state.preset.zones = { ...mood.zones };
  state.selectedStoneId = state.preset.zones[state.preset.activeZoneKey];
  syncAllUI();
}

function syncPresetSliders() {
  document.getElementById("raysSlider").value = state.preset.params.rays;
  document.getElementById("raysVal").textContent = state.preset.params.rays;
  const cPct = Math.round(state.preset.params.curve * 100);
  document.getElementById("curveSlider").value = cPct;
  document.getElementById("curveVal").textContent = `${cPct}%`;
  const sPct = Math.round(state.preset.params.scale * 100);
  document.getElementById("scaleSlider").value = sPct;
  document.getElementById("scaleVal").textContent = `${sPct}%`;
  document.querySelectorAll("#borderGroup .mini-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.border === state.preset.borderStyle);
  });
}

function syncAllUI() {
  syncPresetSliders();
  renderSelectedElPanel();
  renderActiveLayers();
  renderStoneDock();
  if (state.mode === "presets") renderArchGrid();
  scheduleRender();
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.getElementById("liveHint").textContent = t(state.mode === "create" ? "hintCreate" : "hintPresets");
  document.getElementById("langToggle").textContent = state.lang === "en" ? "中" : "EN";
  renderElementPalette();
  renderQuickMoods();
  syncAllUI();
}

function downloadCanvas(canvas, name) {
  const a = document.createElement("a");
  a.download = name;
  a.href = canvas.toDataURL("image/png");
  a.click();
}

/* =========================================================
   CANVAS INTERACTIONS (DRAG ELEMENTS, DRAW 4× CURVES, CLICK PRESETS)
   ========================================================= */

function bindCanvasInteractions() {
  const canvas = document.getElementById("mainCanvas");
  let activeDragEl = null;
  let drawingCurve = null;

  canvas.addEventListener("pointerdown", (e) => {
    if (state.view !== "single" || e.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (state.mode === "create") {
      if (state.createTool === "curve") {
        // Start drawing a pure mathematical Bezier waterjet inlay arc (auto-snaps to symmetry axes!)
        pushHistory();
        let qx = nx > 0.5 ? 1 - nx : nx;
        let qy = ny > 0.5 ? 1 - ny : ny;
        if (qx < 0.035) qx = 0;
        if (qy < 0.035) qy = 0;
        if (Math.abs(qx - 0.5) < 0.035) qx = 0.5;
        if (Math.abs(qy - 0.5) < 0.035) qy = 0.5;
        drawingCurve = {
          id: `el_${nextElId++}`,
          kind: "curve",
          points: [{ x: qx, y: qy }],
          arc: null,
          width: 0.026,
          stoneId: state.selectedStoneId,
        };
        state.blank.elements.push(drawingCurve);
        state.blank.selectedElementId = drawingCurve.id;
        canvas.setPointerCapture(e.pointerId);
        scheduleRender();
        return;
      }

      // Select & drag placed element
      const hit = window.PatternEngine.hitTestBlankElement(state.blank.elements, nx, ny);
      if (hit) {
        pushHistory();
        state.blank.selectedElementId = hit.id;
        state.selectedStoneId = hit.stoneId;
        if (hit.kind === "shape") {
          activeDragEl = hit;
          canvas.setPointerCapture(e.pointerId);
        }
        syncAllUI();
      } else {
        state.blank.selectedElementId = null;
        syncAllUI();
      }
      return;
    }

    // Mode 2 (Presets): Direct 0ms Path2D click-to-paint
    const hit = window.PatternEngine.hitTestRegion(canvas, state.preset.currentRegions, nx * canvas.width, ny * canvas.height);
    pushHistory();
    state.preset.activeZoneKey = hit;
    state.preset.zones[hit] = state.selectedStoneId;
    syncAllUI();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (state.view !== "single") return;
    const rect = canvas.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    if (drawingCurve) {
      let qx = nx > 0.5 ? 1 - nx : nx;
      let qy = ny > 0.5 ? 1 - ny : ny;
      if (qx < 0.035) qx = 0;
      if (qy < 0.035) qy = 0;
      if (Math.abs(qx - 0.5) < 0.035) qx = 0.5;
      if (Math.abs(qy - 0.5) < 0.035) qy = 0.5;
      const last = drawingCurve.points[drawingCurve.points.length - 1];
      if (Math.hypot(qx - last.x, qy - last.y) > 0.01) {
        drawingCurve.points.push({ x: qx, y: qy });
        drawingCurve.arc = window.PatternEngine.fitArchitecturalArc(drawingCurve.points);
        scheduleRender();
      }
      return;
    }

    if (activeDragEl) {
      let qx = nx > 0.5 ? 1 - nx : nx;
      let qy = ny > 0.5 ? 1 - ny : ny;
      const def = window.PatternEngine.CREATE_ELEMENTS.find((d) => d.id === activeDragEl.shape);
      const res = applySmartSnap(qx, qy, !!(def && def.cornerAnchored));
      activeDragEl.x = res.x;
      activeDragEl.y = res.y;
      state.snapBadge = res.snapped ? { x: res.x, y: res.y } : null;
      scheduleRender();
      return;
    }

    // Hover feedback
    if (state.mode === "create") {
      const hit = window.PatternEngine.hitTestBlankElement(state.blank.elements, nx, ny);
      const hid = hit ? hit.id : null;
      if (state.blank.hoverElementId !== hid) {
        state.blank.hoverElementId = hid;
        scheduleRender();
      }
    } else {
      const hit = window.PatternEngine.hitTestRegion(canvas, state.preset.currentRegions, nx * canvas.width, ny * canvas.height);
      if (state.preset.hoverZoneKey !== hit) {
        state.preset.hoverZoneKey = hit;
        scheduleRender();
      }
    }
  });

  const endGesture = () => {
    if (drawingCurve) {
      drawingCurve.arc = window.PatternEngine.fitArchitecturalArc(drawingCurve.points);
      if (!drawingCurve.arc) {
        state.blank.elements.pop();
      }
      drawingCurve = null;
      syncAllUI();
    }
    if (activeDragEl) {
      activeDragEl = null;
      state.snapBadge = null;
      scheduleRender();
    }
  };

  canvas.addEventListener("pointerup", endGesture);
  canvas.addEventListener("pointercancel", endGesture);
  canvas.addEventListener("pointerleave", () => {
    if (state.mode === "create" && state.blank.hoverElementId) {
      state.blank.hoverElementId = null;
      scheduleRender();
    } else if (state.mode === "presets" && state.preset.hoverZoneKey) {
      state.preset.hoverZoneKey = null;
      scheduleRender();
    }
  });
}

function bindEvents() {
  bindCanvasInteractions();

  // Mode Switch (Blank Canvas vs 10 Presets)
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === state.mode));
      document.getElementById("createLeftRail").classList.toggle("hidden", state.mode !== "create");
      document.getElementById("presetsLeftRail").classList.toggle("hidden", state.mode !== "presets");
      document.getElementById("liveHint").textContent = t(state.mode === "create" ? "hintCreate" : "hintPresets");
      setCreateTool(state.createTool);
      syncAllUI();
    });
  });

  // Create Tool Group (Place/Move vs Draw Arc)
  document.querySelectorAll("#createToolGroup .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => setCreateTool(btn.dataset.ctool));
  });

  // Snap & Alignment Toggles + Quick 1-Click Align Buttons + Stone Color Filter
  document.getElementById("toggleEdgeSnap").addEventListener("click", (e) => {
    state.edgeSnap = !state.edgeSnap;
    e.currentTarget.classList.toggle("active", state.edgeSnap);
  });
  document.getElementById("toggleDiagSnap").addEventListener("click", (e) => {
    state.diagSnap = !state.diagSnap;
    e.currentTarget.classList.toggle("active", state.diagSnap);
    scheduleRender();
  });
  document.querySelectorAll("#quickAlignGroup [data-align]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = state.blank.elements.find((x) => x.id === state.blank.selectedElementId);
      if (!el || el.kind === "curve") return;
      pushHistory();
      const mode = btn.dataset.align;
      if (mode === "corner") { el.x = 0; el.y = 0; el.rot = 0; }
      else if (mode === "diag") { const avg = (el.x + el.y) / 2; el.x = avg; el.y = avg; }
      else if (mode === "center") { el.x = 0.5; el.y = 0.5; }
      syncAllUI();
    });
  });
  document.querySelectorAll("#stoneCatBar .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.stoneCategory = btn.dataset.cat;
      document.querySelectorAll("#stoneCatBar .cat-pill").forEach((b) => b.classList.toggle("active", b.dataset.cat === state.stoneCategory));
      renderStoneDock();
    });
  });

  // Selected Element Size, Rotation, Delete
  document.getElementById("elSizeSlider").addEventListener("input", (e) => {
    const el = state.blank.elements.find((x) => x.id === state.blank.selectedElementId);
    if (!el) return;
    const v = Number(e.target.value);
    document.getElementById("elSizeVal").textContent = `${v}%`;
    if (el.kind === "curve") el.width = v / 400;
    else el.size = v / 100;
    scheduleRender();
  });

  document.getElementById("elRotSlider").addEventListener("input", (e) => {
    const el = state.blank.elements.find((x) => x.id === state.blank.selectedElementId);
    if (!el) return;
    el.rot = Number(e.target.value);
    document.getElementById("elRotVal").textContent = `${el.rot}°`;
    scheduleRender();
  });

  document.getElementById("deleteElBtn").addEventListener("click", () => {
    if (!state.blank.selectedElementId) return;
    pushHistory();
    state.blank.elements = state.blank.elements.filter((x) => x.id !== state.blank.selectedElementId);
    state.blank.selectedElementId = null;
    syncAllUI();
  });

  document.getElementById("starterBtn").addEventListener("click", autoSketchBlank);
  document.getElementById("clearCanvasBtn").addEventListener("click", () => {
    pushHistory();
    state.blank.elements = [];
    state.blank.selectedElementId = null;
    syncAllUI();
  });

  // Preset Sliders
  document.getElementById("raysSlider").addEventListener("input", (e) => {
    state.preset.params.rays = Number(e.target.value);
    document.getElementById("raysVal").textContent = state.preset.params.rays;
    scheduleRender();
  });
  document.getElementById("curveSlider").addEventListener("input", (e) => {
    const pct = Number(e.target.value);
    state.preset.params.curve = pct / 100;
    document.getElementById("curveVal").textContent = `${pct}%`;
    scheduleRender();
  });
  document.getElementById("scaleSlider").addEventListener("input", (e) => {
    const pct = Number(e.target.value);
    state.preset.params.scale = pct / 100;
    document.getElementById("scaleVal").textContent = `${pct}%`;
    scheduleRender();
  });

  document.querySelectorAll("#borderGroup .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      pushHistory();
      state.preset.borderStyle = btn.dataset.border;
      syncAllUI();
    });
  });

  // Veining, Finish, Seam
  document.querySelectorAll("#veiningGroup .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bookmatch = btn.dataset.bm === "true";
      document.querySelectorAll("#veiningGroup .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.bm === String(state.bookmatch)));
      scheduleRender();
    });
  });
  document.querySelectorAll("#finishGroup .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.finish = btn.dataset.finish;
      document.querySelectorAll("#finishGroup .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.finish === state.finish));
      scheduleRender();
    });
  });
  const seamLabels = ["None", "Fine", "Crisp", "Bold"];
  document.getElementById("seamSlider").addEventListener("input", (e) => {
    state.seamLevel = Number(e.target.value);
    document.getElementById("seamVal").textContent = seamLabels[state.seamLevel];
    scheduleRender();
  });

  // Adaptive AI Space Visualizer (4 Space Directions + Live Gemini Image API / Proxy)
  const SPACE_DESCRIPTIONS = {
    salon: "a sunlit luxury Milanese / New York living salon with refined architectural millwork, sculptural seating, and tall windows",
    foyer: "a grand high-ceilinged European residence entryway foyer with arched doorways, plaster moldings, and natural daylight",
    bath: "an ultra-luxury spa-like primary bathroom with a sculptural freestanding stone tub, warm natural light, and serene architectural minimalism",
    lobby: "a prestigious boutique hotel or luxury flagship gallery lobby with monumental proportions and warm architectural lighting",
  };
  const DEMO_BY_SPACE = {
    salon: "./assets/demo_salon.jpg",
    foyer: "./assets/demo_foyer.jpg",
    bath: "./assets/demo_foyer.jpg",
    lobby: "./assets/demo_salon.jpg",
  };

  function buildAdaptiveSpacePrompt() {
    const stones = getUniqueActiveStones().map((s) => s.name).join(", ");
    const spaceDesc = SPACE_DESCRIPTIONS[state.spaceType] || SPACE_DESCRIPTIONS.salon;
    const finishDesc = state.finish === "polished" ? "satin-polished natural marble with soft window reflections" : "honed matte natural marble with velvety daylight sheen";
    return `You are a world-class Milanese interior architect. Use the exact bespoke natural stone inlay pattern shown in the reference image (crafted from ${stones}, ${finishDesc}) to design a breathtaking, ultra-photorealistic 16:9 interior photograph of ${spaceDesc}. Do NOT blindly cover every inch if restraint looks better—intelligently design the overall marble floor composition (such as a framed stone inlay carpet with subtle brushed brass trim surrounded by large-format matching base marble slabs, or a grand focal medallion, or a balanced architectural tile grid—whichever makes this exact pattern look most desirable and high-value). Harmonize the surrounding walls, furniture palette, and natural window lighting with the marble's natural tones so a client immediately wants to commission this floor. Shot on medium-format camera, Architectural Digest editorial photography, ultra-realistic.`;
  }

  async function runLiveAiSpaceRender() {
    const apiKey = (localStorage.getItem("pietra_gemini_key") || "").trim();
    const proxyUrl = (localStorage.getItem("pietra_proxy_url") || "").trim();
    if (!apiKey && !proxyUrl) {
      document.getElementById("geminiKeyInput").value = "";
      document.getElementById("proxyUrlInput").value = "";
      document.getElementById("apiModal").classList.remove("hidden");
      return;
    }

    const mask = document.getElementById("aiLoadingMask");
    mask.classList.remove("hidden");
    try {
      renderActiveSingle(offscreenBase, false);
      const b64 = offscreenBase.toDataURL("image/jpeg", 0.9).split(",")[1];
      const prompt = buildAdaptiveSpacePrompt();
      let imgDataUrl = null;

      if (proxyUrl) {
        const resp = await fetch(proxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, imageBase64: b64, spaceType: state.spaceType }),
        });
        const data = await resp.json();
        if (data.imageDataUrl) imgDataUrl = data.imageDataUrl;
        else throw new Error(data.error || "Proxy did not return imageDataUrl");
      } else {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${encodeURIComponent(apiKey)}`;
        const resp = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: b64 } }] }],
            generationConfig: { responseModalities: ["IMAGE", "TEXT"] },
          }),
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data?.error?.message || `HTTP ${resp.status}`);
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p) => p.inlineData || p.inline_data);
        const raw = imgPart?.inlineData || imgPart?.inline_data;
        if (!raw?.data) throw new Error("Model did not return an image. Check API key / model access.");
        imgDataUrl = `data:${raw.mimeType || raw.mime_type || "image/png"};base64,${raw.data}`;
      }

      state.generatedRoomDataUrl = imgDataUrl;
      document.getElementById("aiRoomImg").src = imgDataUrl;
      document.getElementById("aiStatusLabel").textContent = state.lang === "zh" ? "AI 实时生成实景" : "LIVE AI SPACE RENDER";
      showToast(state.lang === "zh" ? "专属实景大片已生成！" : "Bespoke architectural space rendered!");
    } catch (err) {
      showToast(`AI Render error: ${err.message}`);
    } finally {
      mask.classList.add("hidden");
    }
  }

  document.querySelectorAll("[data-space]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.spaceType = btn.dataset.space;
      document.querySelectorAll("[data-space]").forEach((b) => b.classList.toggle("active", b.dataset.space === state.spaceType));
      if (!state.generatedRoomDataUrl) {
        document.getElementById("aiRoomImg").src = DEMO_BY_SPACE[state.spaceType];
      }
    });
  });

  document.getElementById("aiGenerateBtn").addEventListener("click", runLiveAiSpaceRender);
  document.getElementById("aiApiSettingsBtn").addEventListener("click", () => {
    document.getElementById("geminiKeyInput").value = localStorage.getItem("pietra_gemini_key") || "";
    document.getElementById("proxyUrlInput").value = localStorage.getItem("pietra_proxy_url") || "";
    document.getElementById("apiModal").classList.remove("hidden");
  });

  document.getElementById("apiConfigForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const k = document.getElementById("geminiKeyInput").value.trim();
    const p = document.getElementById("proxyUrlInput").value.trim();
    if (k) localStorage.setItem("pietra_gemini_key", k);
    else localStorage.removeItem("pietra_gemini_key");
    if (p) localStorage.setItem("pietra_proxy_url", p);
    else localStorage.removeItem("pietra_proxy_url");
    document.getElementById("apiModal").classList.add("hidden");
    if (k || p) runLiveAiSpaceRender();
    else showToast(state.lang === "zh" ? "请先填入 API Key 或代理地址" : "Enter an API Key or Proxy URL first.");
  });

  document.getElementById("copyPromptBtn").addEventListener("click", async () => {
    const prompt = buildAdaptiveSpacePrompt();
    try {
      await navigator.clipboard.writeText(prompt);
      showToast(state.lang === "zh" ? "已复制建筑实景提示词，可直接粘贴到 Flow / Midjourney！" : "Copied architectural prompt to clipboard!");
    } catch {
      showToast("Prompt ready in console.");
    }
  });

  document.getElementById("dlRoomBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = state.generatedRoomDataUrl || document.getElementById("aiRoomImg").src;
    a.download = `PIETRA_${computePatternId()}_${state.spaceType}.jpg`;
    a.click();
    showToast(state.lang === "zh" ? "已保存实景空间效果图" : "Saved architectural space render");
  });

  // View Switcher (Canvas / 3x3 Tile / In-Room)
  document.querySelectorAll("#viewSegment .seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      document.querySelectorAll("#viewSegment .seg-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
      scheduleRender();
    });
  });

  document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("theme-light"));
  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    applyI18n();
  });
  document.getElementById("undoBtn").addEventListener("click", undo);
  document.getElementById("shuffleBtn").addEventListener("click", surpriseRemix);

  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") { e.preventDefault(); surpriseRemix(); }
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") { e.preventDefault(); undo(); }
    else if ((e.key === "Backspace" || e.key === "Delete") && state.mode === "create" && state.blank.selectedElementId) {
      pushHistory();
      state.blank.elements = state.blank.elements.filter((x) => x.id !== state.blank.selectedElementId);
      state.blank.selectedElementId = null;
      syncAllUI();
    }
  });

  // Export Modal
  document.getElementById("exportBtn").addEventListener("click", () => {
    const mini = document.createElement("canvas");
    mini.width = 256; mini.height = 256;
    renderActiveSingle(mini, false);
    const { normalCanvas, roughCanvas } = window.PatternEngine.generatePbrMaps(mini);
    document.getElementById("prevDiffuse").getContext("2d").drawImage(mini, 0, 0, 180, 180);
    document.getElementById("prevNormal").getContext("2d").drawImage(normalCanvas, 0, 0, 180, 180);
    document.getElementById("prevRough").getContext("2d").drawImage(roughCanvas, 0, 0, 180, 180);
    document.getElementById("exportModal").classList.remove("hidden");
  });

  document.getElementById("dlDiffuseBtn").addEventListener("click", () => {
    const hi = document.createElement("canvas");
    hi.width = 1600; hi.height = 1600;
    renderActiveSingle(hi, false);
    const pid = computePatternId();
    downloadCanvas(hi, `${pid}_RealMarble_Seamless.png`);
    showToast(`Exported ${pid}_RealMarble_Seamless.png`);
  });

  document.getElementById("pbrUnlockForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const hi = document.createElement("canvas");
    hi.width = 1024; hi.height = 1024;
    renderActiveSingle(hi, false);
    const { normalCanvas, roughCanvas } = window.PatternEngine.generatePbrMaps(hi);
    const pid = computePatternId();
    downloadCanvas(hi, `${pid}_Diffuse.png`);
    setTimeout(() => downloadCanvas(normalCanvas, `${pid}_Normal.png`), 250);
    setTimeout(() => downloadCanvas(roughCanvas, `${pid}_Roughness.png`), 500);
    document.getElementById("exportModal").classList.add("hidden");
    showToast(`Downloading 3-map PBR Pack (${pid})`);
  });

  // Make it real Drawer
  document.getElementById("makeRealBtn").addEventListener("click", () => {
    renderActiveSingle(document.getElementById("drawerPreviewCanvas"), false);
    document.getElementById("drawerPatternId").textContent = computePatternId();
    const list = document.getElementById("drawerStoneList");
    list.innerHTML = "";
    getUniqueActiveStones().forEach((s) => {
      const tag = document.createElement("span");
      tag.className = "drawer-stone-tag";
      tag.textContent = state.lang === "zh" ? s.zh : s.name;
      list.appendChild(tag);
    });
    document.getElementById("realDrawer").classList.remove("hidden");
  });

  document.querySelectorAll(".choice-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".choice-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      const val = card.querySelector("input").value;
      const btn = document.getElementById("realSubmitBtn");
      if (val === "swatch") btn.textContent = state.lang === "zh" ? "继续 — $49 石材小样盒" : "Continue — $49 Sample Box";
      else if (val === "tile") btn.textContent = state.lang === "zh" ? "继续 — $190 定制实体样板" : "Continue — $190 Custom Sample Tile";
      else btn.textContent = state.lang === "zh" ? "提交申请深化 CAD 与报价" : "Request Shop CAD & Quote";
    });
  });

  document.getElementById("realForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("realDrawer").classList.add("hidden");
    showToast(`Saved ${computePatternId()} — our stone atelier will follow up shortly.`);
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => document.getElementById(btn.dataset.close).classList.add("hidden"));
  });
  document.querySelectorAll(".modal-overlay, .drawer-overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) ov.classList.add("hidden");
    });
  });
}

async function init() {
  bindEvents();
  renderElementPalette();
  renderQuickMoods();
  await window.StoneEngine.preloadAllStones();
  renderStoneDock();
  renderArchGrid();
  syncAllUI();
}

document.addEventListener("DOMContentLoaded", init);
