/**
 * Bespoke Stone Studio Controller (P0 Commerce & Share Ready)
 * Mode 1: Blank Canvas (1/4-Quadrant Drag Geometric Elements + Freehand Draw Arc -> auto 4× mirror + seamless 3×3 tile)
 * Mode 2: 10 Classic Presets (Live Parametric Sculpting + Direct Path2D Click/Drop Recoloring)
 */

const CFG = window.SITE_CONFIG;
const track = (name, payload) => window.Analytics && window.Analytics.track(name, payload);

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
    btnDlPattern: "1. Download Pattern",
    btnCopyFlowPrompt: "2. Copy Prompt for Flow",
    aiBadgeDemo: "FLOW / AI SPACE PROMPT",
    aiExampleTag: "Example · Upload pattern + paste prompt in Flow",
    btnShare: "Share",
    btnExport: "Export Texture",
    btnExportShort: "Export",
    btnMakeReal: "Make it real",
    purchaseLead: "Make this real —",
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
    catAll: "All (40)",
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
    hintCreate: "Drag elements into any corner (auto-mirrors 4×) · Drag real marble pucks onto pieces · Try 3×3 Tile",
    hintPresets: "Click or drop real marble onto any zone · Sculpt on the left · Space to remix",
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
    expKicker: "MATERIAL TEXTURE & SHARE",
    expTitle: "Export for 3D Rendering",
    expSub: "Seamless 1600px real marble textures ready for SketchUp, Rhino, Blender, 3ds Max, and D5.",
    btnDlSeamless: "Seamless PNG (Free)",
    btnDlSharePng: "Share Image PNG",
    emailBoxLabel: "Download 3 PBR maps. Your email is for studio follow-up only.",
    leadNameLabel: "Name or studio",
    leadEmailLabel: "Work email",
    btnDlPbr: "Download PBR",
    retryContact: "Retry contact submission",
    realKicker: "FROM PIXELS TO REAL STONE",
    realTitle: "Turn your pattern into real marble.",
    samplePhotoCaption: "Finished 30×30cm, 15mm hand-honed inlaid marble sample photo (awaiting studio asset)",
    choiceTile: "Custom Inlaid Sample Tile (30×30cm)",
    choiceSwatch: "24-Stone Material Swatch Box",
    choiceCad: "Project Shop CAD & Quote",
    trustDdpTitle: "DDP Door-to-Door",
    trustDdpBody: "Duties & taxes included (US, EU, UK & Middle East)",
    trustDamageTitle: "Damage Guarantee",
    trustDamageBody: "Free replacement if damaged in transit",
    trustPayTitle: "Payment Method",
    trustPayBody: "PayPal payment link emailed after form submission",
    trustCreditTitle: "100% Credit Rule",
    trustCreditBody: "Sample & swatch fees fully credited to first project order",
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
    btnDlPattern: "1. 下载当前图案",
    btnCopyFlowPrompt: "2. 复制提示词去 Flow 生成",
    aiBadgeDemo: "FLOW / AI 实景提示词",
    aiExampleTag: "参考效果 · 下载图案并粘贴提示词到 Flow / 生图软件",
    btnShare: "分享链接",
    btnExport: "导出贴图",
    btnExportShort: "导出",
    btnMakeReal: "做成实物",
    purchaseLead: "做成真实大理石 —",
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
    catAll: "全部 (40)",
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
    hintCreate: "拖元素进一角自动四向对称 · 拖底部真实大理石换材 · 切「3×3 通铺」看整片连贯大地面",
    hintPresets: "直接点击或拖拽底部真实大理石到画布任意区域换材 · 左侧滑块捏形 · 空格随机灵感",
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
    expKicker: "3D 渲染贴图与分享图",
    expTitle: "导出无缝真实石材贴图",
    expSub: "1600px 真实天然大理石无缝纹理，直接拖进 SketchUp、Rhino、Blender、3ds Max、D5 渲染。",
    btnDlSeamless: "免费下载无缝 PNG",
    btnDlSharePng: "下载带字标分享图",
    emailBoxLabel: "下载 3 张 PBR 贴图，邮箱仅供工作室后续联系。",
    leadNameLabel: "姓名或工作室",
    leadEmailLabel: "工作邮箱",
    btnDlPbr: "下载 PBR",
    retryContact: "重新提交联系邮箱",
    realKicker: "从屏幕走向真实大理石",
    realTitle: "把你设计的图案做成实体石材",
    samplePhotoCaption: "30×30cm、15mm 厚实拍成品定制拼花样板图占位（待替换真实样板照片）",
    choiceTile: "定制图案实体样板 (30×30cm)",
    choiceSwatch: "24 种天然大理石色卡盒",
    choiceCad: "项目深化 CAD 与免费报价",
    trustDdpTitle: "DDP 到门含税",
    trustDdpBody: "美 / 欧 / 英 / 中东均含关税与运费直达",
    trustDamageTitle: "破损免费补发",
    trustDamageBody: "国际运输途中有任何破损免费重新补发",
    trustPayTitle: "付款方式",
    trustPayBody: "提交表单后邮件发送 PayPal 支付链接（当前不扣款）",
    trustCreditTitle: "全额抵扣规则",
    trustCreditBody: "样品与色卡费用可 100% 抵扣首个项目订单",
  },
};

const QUICK_MOODS = [
  {
    name: "Ritz Noir",
    zh: "经典黑白金",
    zones: { field: "thassos-white", outer: "nero-assoluto", primary: "nero-marquina", secondary: "thassos-white", accent: "brushed-brass" },
  },
  {
    name: "Milanese Emerald",
    zh: "纯白墨绿",
    zones: { field: "thassos-white", outer: "prada-green", primary: "verde-alpi", secondary: "bianco-carrara", accent: "brushed-brass" },
  },
  {
    name: "Roman Travertine",
    zh: "老钱暖米洞石",
    zones: { field: "castro-grey", outer: "botticino", primary: "roman-travertine", secondary: "castro-grey", accent: "brushed-bronze" },
  },
  {
    name: "Nordic Stone",
    zh: "极简高级灰",
    zones: { field: "bianco-carrara", outer: "pietra-grey", primary: "calacatta-grey", secondary: "irish-grey", accent: "brushed-bronze" },
  },
  {
    name: "Venetian Rosso",
    zh: "纯白宫廷红",
    zones: { field: "thassos-white", outer: "rosso-levanto", primary: "rosso-levanto", secondary: "bianco-carrara", accent: "brushed-brass" },
  },
  {
    name: "Siena Terracotta",
    zh: "暖米赤陶洞石",
    zones: { field: "castro-grey", outer: "rosewood-vein", primary: "red-travertine", secondary: "castro-grey", accent: "brushed-brass" },
  },
  {
    name: "Parisian Jade",
    zh: "纯白浅翡翠",
    zones: { field: "thassos-white", outer: "ming-green", primary: "bvlgari-jade", secondary: "thassos-white", accent: "brushed-brass" },
  },
  {
    name: "Dark Obsidian",
    zh: "暗夜黑灰金",
    zones: { field: "nero-assoluto", outer: "pietra-grey", primary: "napoleon-black", secondary: "glacier-grey", accent: "brushed-brass" },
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
  mode: "presets", // Default to curated preset ('presets'); user can switch to 'create' (Blank Canvas) anytime
  view: "single", // 'single' | 'repeat' | 'room'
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
  activeBuyOption: "sample", // 'sample' | 'swatch' | 'quote'
  hasPulsedPurchase: false,

  // Mode 1: Blank Canvas state
  blank: {
    baseStone: "bianco-carrara",
    elements: [],
    selectedElementId: null,
    hoverElementId: null,
  },

  // Mode 2: 10 Presets state (Default: Venetian Lattice + Ritz Noir — clean, iconic architectural luxury)
  preset: {
    archId: "lattice",
    params: { rays: 8, curve: 0.45, scale: 0.92 },
    borderStyle: "none",
    activeZoneKey: "primary",
    hoverZoneKey: null,
    zones: {
      field: "thassos-white",
      outer: "nero-assoluto",
      primary: "nero-marquina",
      secondary: "thassos-white",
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
    const prevEl = document.getElementById("aiPromptPreview");
    if (prevEl && typeof window._buildFlowPrompt === "function") {
      prevEl.textContent = window._buildFlowPrompt();
    }
    return;
  }

  if (main.width !== 900 || main.height !== 900) {
    main.width = 900;
    main.height = 900;
  }

  if (state.view === "repeat") {
    const ctx = main.getContext("2d");
    const S = main.width;
    const tile = S / 3;
    const tileCanvas = drawMain._tileCanvas || (drawMain._tileCanvas = document.createElement("canvas"));
    if (tileCanvas.width !== tile || tileCanvas.height !== tile) {
      tileCanvas.width = tile;
      tileCanvas.height = tile;
    }
    ctx.clearRect(0, 0, S, S);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        window.StoneEngine._tileCtx = { r, c, cols: 3, rows: 3 };
        renderActiveSingle(tileCanvas, false);
        ctx.drawImage(tileCanvas, c * tile, r * tile, tile, tile);
      }
    }
    window.StoneEngine._tileCtx = null;
  } else {
    window.StoneEngine._tileCtx = null;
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
  const brandPrefix = (CFG && CFG.brand && CFG.brand.shortPrefix) || "AT";
  const pre = state.mode === "create" ? "DIY" : state.preset.archId.slice(0, 3).toUpperCase();
  const sig =
    state.mode === "create"
      ? state.blank.baseStone + JSON.stringify(state.blank.elements)
      : state.preset.archId + JSON.stringify(state.preset.zones) + state.preset.params.rays;
  let h = 0;
  for (let i = 0; i < sig.length; i++) h = (h * 31 + sig.charCodeAt(i)) % 9973;
  return `${brandPrefix}-${pre}-${String(Math.abs(h)).padStart(4, "0")}`;
}

/* =========================================================
   URL STATE PERSISTENCE & SHARE LINK ENCODING
   ========================================================= */

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(b64) {
  const norm = b64.replace(/-/g, "+").replace(/_/g, "/");
  const pad = norm.length % 4 ? "=".repeat(4 - (norm.length % 4)) : "";
  const bin = atob(norm + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function serializeDesignForUrl() {
  const payload = {
    m: state.mode === "create" ? "c" : "p",
    v: state.view,
    bm: state.bookmatch ? 1 : 0,
    f: state.finish === "polished" ? "p" : "h",
    sl: state.seamLevel,
  };
  if (state.mode === "create") {
    payload.b = {
      bs: state.blank.baseStone,
      els: state.blank.elements.map((el) => {
        if (el.kind === "curve") {
          return {
            k: "c",
            a: el.arc
              ? [
                  +el.arc.p0.x.toFixed(3),
                  +el.arc.p0.y.toFixed(3),
                  +el.arc.ctrl.x.toFixed(3),
                  +el.arc.ctrl.y.toFixed(3),
                  +el.arc.p1.x.toFixed(3),
                  +el.arc.p1.y.toFixed(3),
                ]
              : null,
            w: +(el.width || 0.024).toFixed(4),
            s: el.stoneId,
          };
        }
        return {
          k: "s",
          sh: el.shape,
          x: +el.x.toFixed(3),
          y: +el.y.toFixed(3),
          sz: +el.size.toFixed(3),
          r: el.rot || 0,
          s: el.stoneId,
        };
      }),
    };
  } else {
    payload.p = {
      a: state.preset.archId,
      pr: [state.preset.params.rays, +state.preset.params.curve.toFixed(2), +state.preset.params.scale.toFixed(2)],
      bd: state.preset.borderStyle,
      z: state.preset.zones,
    };
  }
  return toBase64Url(JSON.stringify(payload));
}

function syncUrlState(immediate = false) {
  const run = () => {
    try {
      const encoded = serializeDesignForUrl();
      const url = new URL(window.location.href);
      url.searchParams.set("d", encoded);
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      console.warn("[ShareURL] Could not update URL:", err);
    }
  };
  clearTimeout(syncUrlState._timer);
  if (immediate) run();
  else syncUrlState._timer = setTimeout(run, 220);
}

function restoreDesignFromUrl() {
  try {
    const url = new URL(window.location.href);
    const raw = url.searchParams.get("d");
    if (!raw) return false;
    const data = JSON.parse(fromBase64Url(raw));
    if (!data || typeof data !== "object") return false;

    state.mode = data.m === "c" ? "create" : "presets";
    if (["single", "repeat", "room"].includes(data.v)) state.view = data.v;
    state.bookmatch = !!data.bm;
    state.finish = data.f === "p" ? "polished" : "honed";
    if (typeof data.sl === "number") state.seamLevel = Math.min(3, Math.max(0, data.sl));

    if (data.b && typeof data.b === "object") {
      if (data.b.bs) state.blank.baseStone = data.b.bs;
      if (Array.isArray(data.b.els)) {
        state.blank.elements = data.b.els
          .map((item) => {
            if (item.k === "c" && Array.isArray(item.a) && item.a.length === 6) {
              return {
                id: `el_${nextElId++}`,
                kind: "curve",
                arc: {
                  p0: { x: item.a[0], y: item.a[1] },
                  ctrl: { x: item.a[2], y: item.a[3] },
                  p1: { x: item.a[4], y: item.a[5] },
                },
                width: item.w || 0.024,
                stoneId: item.s || "verde-alpi",
              };
            }
            if (item.k === "s") {
              return {
                id: `el_${nextElId++}`,
                kind: "shape",
                shape: item.sh || "diamond",
                x: Number(item.x) || 0,
                y: Number(item.y) || 0,
                size: Number(item.sz) || 0.13,
                rot: Number(item.r) || 0,
                stoneId: item.s || "verde-alpi",
              };
            }
            return null;
          })
          .filter(Boolean);
      }
    }

    if (data.p && typeof data.p === "object") {
      if (data.p.a) state.preset.archId = data.p.a;
      if (Array.isArray(data.p.pr) && data.p.pr.length === 3) {
        state.preset.params = {
          rays: Number(data.p.pr[0]) || 8,
          curve: Number(data.p.pr[1]) || 0.45,
          scale: Number(data.p.pr[2]) || 0.92,
        };
      }
      if (data.p.bd) state.preset.borderStyle = data.p.bd;
      if (data.p.z && typeof data.p.z === "object") {
        state.preset.zones = { ...state.preset.zones, ...data.p.z };
      }
    }
    return true;
  } catch (err) {
    console.warn("[ShareURL] Invalid design param, falling back to default preset:", err);
    return false;
  }
}

/* =========================================================
   BRAND, PRICING & PURCHASE BAR HELPERS
   ========================================================= */

function applyBrandAndPricingCopy() {
  const b = CFG.brand;
  const p = CFG.pricing;
  const isZh = state.lang === "zh";

  document.title = `${b.name} — ${isZh ? b.pageTitleZh : b.pageTitleEn}`;
  const brandEl = document.getElementById("brandWord");
  if (brandEl) brandEl.textContent = b.name;
  const logoEl = document.getElementById("brandLogoImg");
  if (logoEl && b.logoUrl) {
    logoEl.alt = b.name;
    if (logoEl.getAttribute("src") !== b.logoUrl) logoEl.src = b.logoUrl;
  }

  const vp = document.getElementById("valuePropLine");
  if (vp) vp.textContent = isZh ? b.taglineZh : b.taglineEn;

  const emailInput = document.getElementById("pbrEmailInput");
  if (emailInput) emailInput.placeholder = b.emailPlaceholder;

  // Subtle hover tooltip on topbar "Make it real" button (zero price clutter on canvas)
  const tip = document.getElementById("makeRealTip");
  if (tip) {
    tip.textContent = isZh
      ? `24色卡 $${p.swatchesUsd} · 定制样品 $${p.sampleUsd} · 免费报价`
      : `Swatches $${p.swatchesUsd} · Sample $${p.sampleUsd} · Free quote`;
  }

  // Drawer choice tags & descriptions
  const pSample = document.getElementById("priceSampleTag");
  const pSwatch = document.getElementById("priceSwatchTag");
  const pQuote = document.getElementById("priceQuoteTag");
  if (pSample) pSample.textContent = isZh ? `$${p.sampleUsd} 含运费` : `$${p.sampleUsd} delivered`;
  if (pSwatch) pSwatch.textContent = isZh ? `$${p.swatchesUsd} 含运费` : `$${p.swatchesUsd} delivered`;
  if (pQuote) pQuote.textContent = isZh ? p.quoteLabelZh : p.quoteLabelEn;

  const tileDesc = document.getElementById("choiceTileDesc");
  const swatchDesc = document.getElementById("choiceSwatchDesc");
  const cadDesc = document.getElementById("choiceCadDesc");
  if (tileDesc) {
    tileDesc.textContent = isZh
      ? `30×30cm · 15mm 厚 · 美/欧 $${p.sampleUsd} 含运费，中东 $${p.sampleMiddleEastUsd}。下单后 7 天内发货（寄送 7–14 天），样品费可全额抵扣首个项目单。`
      : `30×30cm · 15mm thick · $${p.sampleUsd} delivered (US/EU/UK), $${p.sampleMiddleEastUsd} Middle East. Ships within 7 days (7–14 days delivery). 100% credited toward your first project order.`;
  }
  if (swatchDesc) {
    swatchDesc.textContent = isZh
      ? `24 种天然大理石 5×5cm 切片盒 · $${p.swatchesUsd} 全球含运费，全额抵扣首个项目单。`
      : `All 24 natural marbles in 5×5cm hand-honed slices · $${p.swatchesUsd} delivered worldwide. Full $${p.swatchesUsd} credited toward your first project order.`;
  }
  if (cadDesc) {
    cadDesc.textContent = isZh
      ? `24 小时内回复报价。流程：50% 定金深化 CAD → Dry-lay 预排版视频验收 → 50% 尾款木箱 DDP 发货。`
      : `Reply within 24 hours. Flow: 50% deposit for shop CAD → dry-lay video approval → 50% balance before crated DDP dispatch.`;
  }

  // Real sample photo slot (when asset URL is provided later)
  const photoSlot = document.getElementById("samplePhotoSlot");
  if (photoSlot && CFG.fulfillment.samplePhotoUrl) {
    photoSlot.innerHTML = `<img src="${CFG.fulfillment.samplePhotoUrl}" alt="Finished 30x30cm custom inlaid marble sample" class="sample-real-photo" />`;
  }

  // Form placeholders in ZH/EN
  const nIn = document.getElementById("leadName");
  const cIn = document.getElementById("leadContact");
  const dIn = document.getElementById("leadDestination");
  const aIn = document.getElementById("leadArea");
  if (nIn) nIn.placeholder = isZh ? "您的姓名或设计工作室" : "Your name or studio";
  document.getElementById("leadWhatsapp").placeholder = isZh ? "WhatsApp（选填）" : "WhatsApp (optional)";
  if (cIn) cIn.placeholder = isZh ? "工作邮箱" : "Work email";
  if (dIn) dIn.placeholder = isZh ? "收货国家与城市（如 New York, US / Dubai）" : "Destination country & city (e.g. New York, US)";
  if (aIn) aIn.placeholder = isZh ? "预估面积（选填，如 18㎡）" : "Approx. area (optional, e.g. 18 m² / 200 sq ft)";

  updateDrawerSubmitLabel();
}

function updateDrawerSubmitLabel() {
  const btn = document.getElementById("realSubmitBtn");
  if (!btn) return;
  const p = CFG.pricing;
  const isZh = state.lang === "zh";
  if (state.activeBuyOption === "sample") {
    btn.textContent = isZh ? `申请定制样品 — $${p.sampleUsd} 含运费` : `Request my $${p.sampleUsd} sample`;
  } else if (state.activeBuyOption === "swatch") {
    btn.textContent = isZh ? `申请 24 色卡盒 — $${p.swatchesUsd} 含运费` : `Request my $${p.swatchesUsd} swatch box`;
  } else {
    btn.textContent = isZh ? "免费获取项目报价（24h 回复）" : "Request free project quote";
  }
}

function triggerPurchasePulseOnce(reason = "design_action") {
  if (state.hasPulsedPurchase) return;
  state.hasPulsedPurchase = true;
  const btn = document.getElementById("makeRealBtn");
  if (btn) {
    btn.classList.remove("pulse-once");
    void btn.offsetWidth;
    btn.classList.add("pulse-once");
    setTimeout(() => btn.classList.remove("pulse-once"), 1400);
  }
  track("sample_module_view", { trigger: reason, patternId: computePatternId() });
}

function selectDrawerOption(option) {
  state.activeBuyOption = ["sample", "swatch", "quote"].includes(option) ? option : "sample";
  document.querySelectorAll("#drawerChoices .choice-card").forEach((card) => {
    const isMatch = card.dataset.option === state.activeBuyOption;
    card.classList.toggle("active", isMatch);
    const radio = card.querySelector("input[type='radio']");
    if (radio) radio.checked = isMatch;
  });
  updateDrawerSubmitLabel();
}

function openRealDrawer(option = "sample", entry = "topbar") {
  selectDrawerOption(option);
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
  prepareLead("realForm");
  track("sample_drawer_opened", { entry, option: state.activeBuyOption, patternId: computePatternId() });
}

function renderMobileControls() {
  const presetStrip = document.getElementById("mobilePresetStrip");
  const blankStrip = document.getElementById("mobileBlankStrip");
  const layerStrip = document.getElementById("mobileLayerStrip");
  const moodStrip = document.getElementById("mobileMoodStrip");
  const stoneNameEl = document.getElementById("mobileStoneName");

  // Update active stone label for touch devices (no hover)
  if (stoneNameEl) {
    const activeStone = window.StoneEngine.getStoneById(state.selectedStoneId);
    stoneNameEl.textContent = state.lang === "zh" ? activeStone.zh : activeStone.name;
  }

  if (presetStrip && blankStrip) {
    presetStrip.classList.toggle("hidden", state.mode !== "presets");
    blankStrip.classList.toggle("hidden", state.mode !== "create");
  }

  // 1. Mobile Preset Pills (Mode: Presets)
  if (presetStrip) {
    presetStrip.innerHTML = "";
    const toBlank = document.createElement("button");
    toBlank.type = "button";
    toBlank.className = "mobile-preset-pill accent-pill";
    toBlank.textContent = state.lang === "zh" ? "＋ 空白自绘" : "+ Blank Canvas";
    toBlank.addEventListener("click", () => {
      state.mode = "create";
      syncModeChrome();
      syncAllUI();
    });
    presetStrip.appendChild(toBlank);

    window.PatternEngine.ARCHITECTURES.forEach((arch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mobile-preset-pill ${state.mode === "presets" && state.preset.archId === arch.id ? "active" : ""}`;
      btn.textContent = state.lang === "zh" ? arch.zh : arch.name;
      btn.addEventListener("click", () => {
        pushHistory();
        state.mode = "presets";
        state.preset.archId = arch.id;
        syncModeChrome();
        syncAllUI();
        triggerPurchasePulseOnce("preset_selected");
        track("preset_selected", { presetId: arch.id, source: "mobile_strip" });
      });
      presetStrip.appendChild(btn);
    });
  }

  // 2. Mobile Blank Canvas Element Pills (Mode: Blank Canvas)
  if (blankStrip) {
    blankStrip.innerHTML = "";
    const toPresets = document.createElement("button");
    toPresets.type = "button";
    toPresets.className = "mobile-preset-pill";
    toPresets.textContent = state.lang === "zh" ? "← 10套母版" : "← Presets";
    toPresets.addEventListener("click", () => {
      state.mode = "presets";
      syncModeChrome();
      syncAllUI();
    });
    blankStrip.appendChild(toPresets);

    const autoBtn = document.createElement("button");
    autoBtn.type = "button";
    autoBtn.className = "mobile-preset-pill accent-pill";
    autoBtn.textContent = state.lang === "zh" ? "✦ 一键起稿" : "✦ Auto Sketch";
    autoBtn.addEventListener("click", autoSketchBlank);
    blankStrip.appendChild(autoBtn);

    window.PatternEngine.CREATE_ELEMENTS.forEach((def) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mobile-preset-pill";
      btn.textContent = `+ ${state.lang === "zh" ? def.zh : def.name}`;
      btn.addEventListener("click", () => {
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
        triggerPurchasePulseOnce("element_placed");
      });
      blankStrip.appendChild(btn);
    });

    if (state.blank.elements.length > 0) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "mobile-preset-pill";
      clearBtn.textContent = state.lang === "zh" ? "清空" : "Clear";
      clearBtn.addEventListener("click", () => {
        pushHistory();
        state.blank.elements = [];
        state.blank.selectedElementId = null;
        syncAllUI();
      });
      blankStrip.appendChild(clearBtn);
    }
  }

  // 3. Mobile Active Layers Strip (shows which zone/element the bottom stone dock will recolor)
  if (layerStrip) {
    layerStrip.innerHTML = "";
    if (state.mode === "presets") {
      const arch = window.PatternEngine.ARCHITECTURES.find((a) => a.id === state.preset.archId) || window.PatternEngine.ARCHITECTURES[0];
      arch.zones.forEach((z) => {
        const stone = window.StoneEngine.getStoneById(state.preset.zones[z.key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mobile-layer-chip ${state.preset.activeZoneKey === z.key ? "active" : ""}`;
        btn.innerHTML = `<i style="background-image:url('${stone.src}')"></i><span>${state.lang === "zh" ? z.zh : z.name}</span>`;
        btn.addEventListener("click", () => {
          state.preset.activeZoneKey = z.key;
          state.selectedStoneId = stone.id;
          syncAllUI(true);
        });
        layerStrip.appendChild(btn);
      });
    } else {
      const baseStone = window.StoneEngine.getStoneById(state.blank.baseStone);
      const baseBtn = document.createElement("button");
      baseBtn.type = "button";
      baseBtn.className = `mobile-layer-chip ${state.blank.selectedElementId === null ? "active" : ""}`;
      baseBtn.innerHTML = `<i style="background-image:url('${baseStone.src}')"></i><span>${state.lang === "zh" ? "整板底石" : "Base Slab"}</span>`;
      baseBtn.addEventListener("click", () => {
        state.blank.selectedElementId = null;
        state.selectedStoneId = state.blank.baseStone;
        syncAllUI(true);
      });
      layerStrip.appendChild(baseBtn);

      state.blank.elements.forEach((item, idx) => {
        const stone = window.StoneEngine.getStoneById(item.stoneId);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mobile-layer-chip ${state.blank.selectedElementId === item.id ? "active" : ""}`;
        btn.innerHTML = `<i style="background-image:url('${stone.src}')"></i><span>#${idx + 1}</span>`;
        btn.addEventListener("click", () => {
          state.blank.selectedElementId = item.id;
          state.selectedStoneId = item.stoneId;
          syncAllUI(true);
        });
        layerStrip.appendChild(btn);
      });
    }
  }

  // 4. Mobile Quick Moods Strip
  if (moodStrip) {
    moodStrip.innerHTML = "";
    QUICK_MOODS.forEach((mood) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mobile-mood-chip";
      const dots = Object.values(mood.zones)
        .slice(0, 3)
        .map((id) => `<i style="background:${window.StoneEngine.getStoneById(id).swatchColor}"></i>`)
        .join("");
      btn.innerHTML = `<span class="mood-dots">${dots}</span><span>${state.lang === "zh" ? mood.zh : mood.name}</span>`;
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
        triggerPurchasePulseOnce("material_changed");
        track("material_changed", { source: "mobile_mood", mood: mood.name });
      });
      moodStrip.appendChild(btn);
    });
  }
}

function renderMobilePresetStrip() {
  renderMobileControls();
}

function syncModeChrome() {
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === state.mode));
  document.getElementById("createLeftRail").classList.toggle("hidden", state.mode !== "create");
  document.getElementById("presetsLeftRail").classList.toggle("hidden", state.mode !== "presets");
  document.getElementById("liveHint").textContent = t(state.mode === "create" ? "hintCreate" : "hintPresets");
  document.querySelectorAll("#viewSegment .seg-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
  document.querySelectorAll("#veiningGroup .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.bm === String(state.bookmatch)));
  document.querySelectorAll("#finishGroup .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.finish === state.finish));
  const seamLabels = ["None", "Fine", "Crisp", "Bold"];
  document.getElementById("seamSlider").value = state.seamLevel;
  document.getElementById("seamVal").textContent = seamLabels[state.seamLevel] || "Fine";
  setCreateTool(state.createTool);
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
      triggerPurchasePulseOnce("element_placed");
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
          triggerPurchasePulseOnce("material_changed");
          track("material_changed", { stoneId: stone.id, source: "dock_drop" });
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
      triggerPurchasePulseOnce("preset_selected");
      track("preset_selected", { presetId: arch.id, source: "rail" });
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
      triggerPurchasePulseOnce("material_changed");
      track("material_changed", { source: "quick_mood", mood: mood.name });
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
      triggerPurchasePulseOnce("material_changed");
      track("material_changed", { stoneId: stone.id, source: "dock_click" });
    });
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
          triggerPurchasePulseOnce("material_changed");
          track("material_changed", { stoneId: stone.id, source: "dock_drop" });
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
  triggerPurchasePulseOnce("surprise_remix");
  track("preset_selected", { presetId: state.preset.archId, source: "surprise_me" });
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

function syncAllUI(skipUrlSync = false) {
  syncPresetSliders();
  renderSelectedElPanel();
  renderActiveLayers();
  renderStoneDock();
  if (state.mode === "presets") renderArchGrid();
  renderMobilePresetStrip();
  scheduleRender();
  if (!skipUrlSync) syncUrlState();
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  applyBrandAndPricingCopy();
  document.getElementById("liveHint").textContent = t(state.mode === "create" ? "hintCreate" : "hintPresets");
  document.getElementById("langToggle").textContent = state.lang === "en" ? "中" : "EN";
  renderElementPalette();
  renderQuickMoods();
  renderMobilePresetStrip();
  syncAllUI(true);
}

function renderWatermarkedSharePng(size = 1600) {
  const hi = document.createElement("canvas");
  hi.width = size;
  hi.height = size;
  renderActiveSingle(hi, false);
  const ctx = hi.getContext("2d");
  const pid = computePatternId();
  const label = `${CFG.brand.name} · ${CFG.brand.shortUrl} · ${pid}`;
  ctx.save();
  ctx.font = `500 ${Math.round(size * 0.0145)}px Inter, -apple-system, sans-serif`;
  const metrics = ctx.measureText(label);
  const padX = Math.round(size * 0.016);
  const padY = Math.round(size * 0.01);
  const boxW = metrics.width + padX * 2;
  const boxH = Math.round(size * 0.0145) + padY * 2;
  const margin = Math.round(size * 0.022);
  const x = size - boxW - margin;
  const y = size - boxH - margin;
  ctx.fillStyle = "rgba(15, 15, 14, 0.56)";
  ctx.beginPath();
  ctx.roundRect(x, y, boxW, boxH, boxH / 2);
  ctx.fill();
  ctx.fillStyle = "rgba(245, 243, 238, 0.88)";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + padX, y + boxH / 2 + 1);
  ctx.restore();
  return { canvas: hi, pid };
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
    triggerPurchasePulseOnce("material_changed");
    track("material_changed", { stoneId: state.selectedStoneId, zone: hit, source: "canvas_click" });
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

// Mount only when the relevant overlay opens. No secret or recipient in the page.
let challengeScript;
function loadChallenge() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!challengeScript) {
    challengeScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      // A slow script must still mount the widget when it eventually arrives.
      const timer = setTimeout(() => {
        script.remove();
        reject(new Error("Turnstile load timeout"));
      }, 60000);
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onload = () => { clearTimeout(timer); resolve(window.turnstile); };
      script.onerror = () => { clearTimeout(timer); script.remove(); reject(); };
      document.head.appendChild(script);
    }).catch(error => { challengeScript = null; throw error; });
  }
  return challengeScript;
}

function showLeadStatus(form, message, kind) {
  const status = form.querySelector(".lead-status");
  status.textContent = message;
  status.dataset.kind = kind;
  if (kind !== "waiting") status.scrollIntoView({ block: "nearest" });
}

function leadFallback(form, reason) {
  if (form.classList.contains("lead-complete")) return;
  const status = form.querySelector(".lead-status");
  const messages = {
    widget: ["Verification could not load. Retry", "验证组件加载失败，请重试"],
    challenge: ["Complete verification and submit again", "请完成人机验证后重新提交"],
    expired: ["Verification expired. Verify again", "验证已过期，请重新验证"],
    verify: ["Verification service unavailable. Retry shortly", "验证服务暂不可用，请稍后重试"],
    details: ["Check your email and required fields", "请检查邮箱及必填项"],
    body: ["We could not read the design. Reload the page and retry", "无法读取设计，请刷新页面重试"],
    service: ["The form service is unavailable. Retry later", "表单服务暂不可用，请稍后再试"],
    email: ["The email service could not confirm delivery. Your entries are still here. Retry later", "邮件服务未确认送达，已保留填写内容。请稍后重试"],
    receipt: ["No delivery receipt received. Check before retrying", "没有收到发信回执，请先核对收件情况"],
    timeout: ["Submission timed out. Your entries are still here. Retry later", "提交超时，已保留填写内容。请稍后重试"],
    offline: ["Form not sent. Unable to connect. Retry later", "无法连接表单服务，尚未发送。请稍后重试"],
    network: ["Connection lost. We could not confirm delivery. Check your connection", "无法连接表单服务，未能确认送达。请检查网络"],
  };
  const zh = state.lang === "zh";
  const [en, cn] = Object.hasOwn(messages, reason) ? messages[reason] : messages.service;
  status.dataset.pending = String(["widget", "challenge", "expired"].includes(reason));
  showLeadStatus(form, zh ? cn + "，或发邮件至 " : en + " or email ", "error");
  const link = document.createElement("a");
  link.textContent = "hello@inlayist.com";
  link.href = "mailto:" + link.textContent;
  status.append(link);
}

async function prepareLead(id) {
  const form = document.getElementById(id);
  if (form.classList.contains("lead-complete")) {
    form.classList.remove("lead-complete");
    form.querySelector(".lead-status").textContent = "";
  }
  if (form.widget != null || form.loadingWidget) return;
  form.loadingWidget = true;
  const status = form.querySelector(".lead-status");
  const waiting = setTimeout(() => {
    if (!status.textContent || status.dataset.pending === "true") {
      status.dataset.pending = "true";
      showLeadStatus(form, state.lang === "zh"
        ? "正在加载人机验证，请稍候。填写内容会保留。"
        : "Loading verification. Please wait. Your entries will stay here.", "waiting");
    }
  }, 3000);
  try {
    if (!CFG.forms?.siteKey) throw Error();
    const api = await loadChallenge();
    clearTimeout(waiting);
    if (status.dataset.pending === "true") status.textContent = "";
    form.widget = api.render(form.querySelector(".lead-check"), {
      sitekey: CFG.forms.siteKey,
      action: id === "realForm" ? "inquiry" : "pbr",
      size: "flexible",
      callback: () => {
        const status = form.querySelector(".lead-status");
        if (status.dataset.pending === "true") status.textContent = "";
      },
      "error-callback": () => {
        const status = form.querySelector(".lead-status");
        if (!status.textContent || status.dataset.pending === "true") leadFallback(form, "widget");
        return true;
      },
      "expired-callback": () => {
        if (!form.querySelector(".lead-status").textContent) leadFallback(form, "expired");
      },
    });
  } catch {
    leadFallback(form, "widget");
  } finally {
    clearTimeout(waiting);
    form.loadingWidget = false;
  }
}

// Probe without a token, contact details or design URL. Never replay a POST.
async function chooseLeadEndpoint() {
  const { endpoint, fallbackEndpoint } = CFG.forms;
  if (!fallbackEndpoint) return endpoint;
  for (const target of [endpoint, fallbackEndpoint]) {
    try {
      const response = await fetch(new URL("/health", target), {
        cache: "no-store", credentials: "omit", redirect: "error",
        referrerPolicy: "no-referrer", signal: AbortSignal.timeout(5000),
      });
      if (response.ok && (await response.json()).ready === true) return target;
    } catch {
      // An unreachable origin is safe to skip before any submission is made.
    }
  }
  return null;
}

async function sendLead(form, payload) {
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return false;
  if (form.widget == null) {
    if (form.loadingWidget) {
      form.querySelector(".lead-status").dataset.pending = "true";
      showLeadStatus(form, state.lang === "zh"
        ? "验证还在加载，尚未发送。请等验证通过后提交。"
        : "Still loading verification. Nothing sent yet. Submit after verification.", "waiting");
      return false;
    }
    leadFallback(form, "widget");
    prepareLead(form.id);
    return false;
  }
  button.disabled = true;
  const inputs = form.querySelectorAll("input:not([type=hidden]):not([readonly])");
  inputs.forEach(input => { input.readOnly = true; });
  const status = form.querySelector(".lead-status");
  const controller = new AbortController();
  let token, slowTimer, deadline, attempted = false;
  try {
    token = window.turnstile.getResponse(form.widget);
    if (!token) {
      leadFallback(form, "challenge");
      return false;
    }
    status.dataset.pending = "false";
    showLeadStatus(form, state.lang === "zh" ? "正在提交…" : "Submitting…", "waiting");
    const started = Date.now();
    slowTimer = setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000);
      if (seconds < 3) return;
      if (!attempted) {
        showLeadStatus(form, state.lang === "zh" ? "正在连接，尚未发送…" : "Connecting. Your form hasn’t been sent yet…", "waiting");
        return;
      }
      showLeadStatus(form, state.lang === "zh"
        ? `正在等待邮件服务确认（已等 ${seconds} 秒）。请勿重复提交，超时后会保留填写内容。`
        : `Waiting for confirmation (${seconds}s). Please don’t submit again. Your entries will stay here if this times out.`, "waiting");
    }, 3000);
    const endpoint = await chooseLeadEndpoint();
    if (!endpoint) {
      leadFallback(form, "offline");
      return false;
    }
    deadline = setTimeout(() => controller.abort(), 45000);
    const shareUrl = new URL(location.pathname, location.origin);
    shareUrl.searchParams.set("d", serializeDesignForUrl());
    attempted = true;
    const response = await fetch(endpoint, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, shareUrl: shareUrl.href, token }),
      signal: controller.signal, redirect: "error", referrerPolicy: "no-referrer",
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result?.ok !== true) {
      const reason = result?.reason || ({400:"details",403:"challenge",502:"email",504:"timeout"})[response.status];
      leadFallback(form, reason === "context" ? "verify" : reason);
      return false;
    }
    form.reset();
    form.classList.add("lead-complete");
    return true;
  } catch {
    leadFallback(form, controller.signal.aborted ? "timeout" : "network");
    return false;
  } finally {
    clearInterval(slowTimer);
    clearTimeout(deadline);
    inputs.forEach(input => { input.readOnly = false; });
    button.disabled = false;
    if (attempted && token) {
      try { window.turnstile.reset(form.widget); }
      catch { form.widget = null; }
    }
  }
}

function bindEvents() {
  bindCanvasInteractions();

  // Mode Switch (Blank Canvas vs 10 Presets)
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      syncModeChrome();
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

  // Flow / AI Space Prompt Studio (Zero-Friction 2-Step: Download Pattern PNG + Copy Tailored Prompt)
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
  window._buildFlowPrompt = buildAdaptiveSpacePrompt;

  document.querySelectorAll("[data-space]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.spaceType = btn.dataset.space;
      document.querySelectorAll("[data-space]").forEach((b) => b.classList.toggle("active", b.dataset.space === state.spaceType));
      document.getElementById("aiRoomImg").src = DEMO_BY_SPACE[state.spaceType];
      const prevEl = document.getElementById("aiPromptPreview");
      if (prevEl) prevEl.textContent = buildAdaptiveSpacePrompt();
    });
  });

  document.getElementById("dlPatternForFlowBtn").addEventListener("click", () => {
    const hi = document.createElement("canvas");
    hi.width = 1600;
    hi.height = 1600;
    renderActiveSingle(hi, false);
    const pid = computePatternId();
    downloadCanvas(hi, `${pid}_Pattern_For_Flow.png`);
    showToast(state.lang === "zh" ? `已下载 ${pid}_Pattern_For_Flow.png，去 Flow 上传作参考图即可！` : `Downloaded ${pid}_Pattern_For_Flow.png — upload it into Flow!`);
  });

  document.getElementById("copyFlowPromptBtn").addEventListener("click", async () => {
    const prompt = buildAdaptiveSpacePrompt();
    try {
      await navigator.clipboard.writeText(prompt);
      showToast(state.lang === "zh" ? "已复制专属建筑提示词！直接粘贴到 Flow / Midjourney 生成大片" : "Copied tailored prompt! Paste into Flow / Midjourney with your pattern.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(state.lang === "zh" ? "已复制专属建筑提示词！" : "Copied tailored architectural prompt!");
    }
  });

  // View Switcher (Canvas / 3x3 Tile / In-Room)
  document.querySelectorAll("#viewSegment .seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      document.querySelectorAll("#viewSegment .seg-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
      scheduleRender();
      syncUrlState();
      if (state.view === "repeat") {
        triggerPurchasePulseOnce("tile_view");
        track("tile_view", { mode: state.mode, patternId: computePatternId() });
      }
    });
  });

  // Side rails toggle (for compact laptops & wide view)
  const toggleRailsBtn = document.getElementById("toggleRailsBtn");
  if (toggleRailsBtn) {
    toggleRailsBtn.addEventListener("click", () => {
      document.body.classList.toggle("rails-collapsed");
      toggleRailsBtn.classList.toggle("active", document.body.classList.contains("rails-collapsed"));
    });
  }

  // Share / Copy Design Link
  document.getElementById("shareLinkBtn").addEventListener("click", async () => {
    syncUrlState(true);
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    track("share_link_copied", { patternId: computePatternId(), mode: state.mode });
    showToast(state.lang === "zh" ? "已复制设计分享链接！打开即可完整还原" : "Design link copied — open anywhere to restore this exact pattern.");
  });

  // Hover tooltip on Make it real tracks passive price discovery
  const makeRealBtn = document.getElementById("makeRealBtn");
  if (makeRealBtn) {
    makeRealBtn.addEventListener("mouseenter", () => {
      if (!makeRealBtn._tipTracked) {
        makeRealBtn._tipTracked = true;
        track("sample_module_view", { trigger: "topbar_hover", patternId: computePatternId() });
      }
    });
  }

  document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("theme-light"));
  const mobTheme = document.getElementById("mobileThemeBtn");
  if (mobTheme) mobTheme.addEventListener("click", () => document.body.classList.toggle("theme-light"));
  const mobExport = document.getElementById("mobileExportBtn");
  if (mobExport) mobExport.addEventListener("click", () => document.getElementById("exportBtn").click());
  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    applyI18n();
  });
  document.getElementById("undoBtn").addEventListener("click", undo);
  document.getElementById("shuffleBtn").addEventListener("click", surpriseRemix);

  function closeAllOverlays() {
    document.querySelectorAll(".modal-overlay, .drawer-overlay").forEach((ov) => ov.classList.add("hidden"));
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllOverlays();
      return;
    }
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
    const pbrButton = document.querySelector("#pbrUnlockForm button");
    pbrButton.dataset.i18n = "btnDlPbr";
    pbrButton.textContent = t("btnDlPbr");
    prepareLead("pbrUnlockForm");
    track("export_clicked", { source: "topbar", patternId: computePatternId() });
  });

  document.getElementById("dlDiffuseBtn").addEventListener("click", () => {
    const hi = document.createElement("canvas");
    hi.width = 1600; hi.height = 1600;
    renderActiveSingle(hi, false);
    const pid = computePatternId();
    downloadCanvas(hi, `${pid}_RealMarble_Seamless.png`);
    track("export_clicked", { source: "seamless_png", patternId: pid });
    showToast(`Exported ${pid}_RealMarble_Seamless.png`);
  });

  document.getElementById("dlSharePngBtn").addEventListener("click", () => {
    const { canvas: shareCanvas, pid } = renderWatermarkedSharePng(1600);
    downloadCanvas(shareCanvas, `${pid}_ShareCard.png`);
    track("export_clicked", { source: "share_card_png", patternId: pid });
    showToast(state.lang === "zh" ? `已导出带字标分享图 ${pid}_ShareCard.png` : `Exported share card ${pid}_ShareCard.png`);
  });

  // Start downloads during the user gesture, independent of notification delivery.
  document.getElementById("pbrUnlockForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.querySelector('[type="submit"]').disabled) return;
    syncUrlState(true);
    const email = document.getElementById("pbrEmailInput").value.trim();
    const pid = computePatternId();
    const button = form.querySelector("button");
    if (button.dataset.i18n === "btnDlPbr") {
      const hi = document.createElement("canvas");
      hi.width = 1024; hi.height = 1024;
      renderActiveSingle(hi, false);
      const { normalCanvas, roughCanvas } = window.PatternEngine.generatePbrMaps(hi);
      downloadCanvas(hi, `${pid}_Diffuse.png`);
      setTimeout(() => downloadCanvas(normalCanvas, `${pid}_Normal.png`), 250);
      setTimeout(() => downloadCanvas(roughCanvas, `${pid}_Roughness.png`), 500);
      button.dataset.i18n = "retryContact";
      button.textContent = t("retryContact");
    }
    if (!await sendLead(form, { option: "pbr", patternId: pid, contact: email })) return;
    track("email_captured", { patternId: pid, source: "export_pbr_unified" });
    showLeadStatus(form, state.lang === "zh" ? "已提交联系邮箱，已启动贴图下载。" : "Contact email submitted. PBR downloads started.", "success");
  });

  // Make it real Drawer (Topbar defaults to $129 Sample)
  document.getElementById("makeRealBtn").addEventListener("click", () => {
    openRealDrawer("sample", "topbar");
  });

  document.querySelectorAll("#drawerChoices .choice-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectDrawerOption(card.dataset.option);
    });
  });

  const inquiryName = document.getElementById("leadName");
  const inquiryEmail = document.getElementById("leadContact");
  const isEmailValue = value => /^[^\s@]+@[^\s@]+$/.test(value.trim());
  // Some autofill tools replace both fields while the email input has focus.
  let lastName = "";
  inquiryEmail.addEventListener("focus", () => {
    if (!isEmailValue(inquiryName.value)) lastName = inquiryName.value;
  });
  function protectName() {
    if (document.activeElement === inquiryEmail && lastName && isEmailValue(inquiryName.value)) {
      inquiryName.value = lastName;
    }
  }
  inquiryName.addEventListener("input", protectName);
  inquiryEmail.addEventListener("input", protectName);
  inquiryName.form.addEventListener("reset", () => { lastName = ""; });

  document.getElementById("realForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.querySelector('[type="submit"]').disabled) return;
    syncUrlState(true);
    const pid = computePatternId();
    const payload = {
      option: state.activeBuyOption,
      patternId: pid,
      name: document.getElementById("leadName").value.trim(),
      contact: document.getElementById("leadContact").value.trim(),
      whatsapp: document.getElementById("leadWhatsapp").value.trim(),
      destination: document.getElementById("leadDestination").value.trim(),
      area: document.getElementById("leadArea").value.trim(),
      shareUrl: window.location.href,
    };
    if (!payload.name || isEmailValue(payload.name)) {
      showLeadStatus(form, state.lang === "zh"
        ? "请在第一栏填写姓名或工作室名称，邮箱请填在第二栏。"
        : "Enter your name or studio in the first field and your email in the second.", "error");
      inquiryName.focus();
      return;
    }
    if (!await sendLead(form, payload)) return;
    track("lead_submitted", { option: payload.option, patternId: pid });
    const isZh = state.lang === "zh";
    showLeadStatus(form,
      isZh
        ? `已收到需求 (${pid}) — PayPal 支付链接或报价将在 24h 内发送至您的邮箱`
        : `Request received (${pid}) — we'll email your PayPal link or quote within 24h.`,
      "success"
    );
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
  applyBrandAndPricingCopy();
  const restored = restoreDesignFromUrl();
  bindEvents();
  syncModeChrome();
  renderElementPalette();
  renderQuickMoods();
  await window.StoneEngine.preloadAllStones();
  renderStoneDock();
  renderArchGrid();
  renderMobilePresetStrip();
  syncAllUI(!restored);
  track("page_view", {
    restoredFromUrl: restored,
    mode: state.mode,
    presetId: state.preset.archId,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
  });
  track("sample_module_view", { trigger: "initial_load", patternId: computePatternId() });
}

document.addEventListener("DOMContentLoaded", init);
