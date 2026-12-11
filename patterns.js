/**
 * PIETRA v4.0 — Dual Engine:
 * 1. Blank Canvas 1/4-Quadrant Symmetry Composer (Drag geometric elements OR draw freehand smooth arcs -> auto 4-way mirror!)
 *    Designed so 3x3 Tiling seamlessly connects corner/edge elements into continuous architectural patterns.
 * 2. 10 Curated Architectural Stone Presets with live parametric sculpting & 0ms Path2D hit-testing.
 */

/* =========================================================
   PART 1: BLANK CANVAS 1/4-QUADRANT SYMMETRY ELEMENTS
   ========================================================= */

const CREATE_ELEMENTS = [
  {
    id: "arc",
    name: "Quarter Arc",
    zh: "1/4 圆弧",
    cornerAnchored: true,
    svg: `<svg viewBox="0 0 36 36"><path d="M4 4 H32 A28 28 0 0 1 4 32 Z" fill="currentColor"/></svg>`,
    buildPath(r) {
      // Right-angle apex anchored directly at (0, 0) so snapping to corner (0,0) forms a PERFECT circle in 3x3 Tile!
      const p = new Path2D();
      p.moveTo(0, 0);
      p.lineTo(r * 1.45, 0);
      p.arc(0, 0, r * 1.45, 0, Math.PI / 2);
      p.closePath();
      return p;
    },
  },
  {
    id: "petal",
    name: "Floral Petal",
    zh: "古典花瓣",
    svg: `<svg viewBox="0 0 36 36"><path d="M18 3 Q31 18 18 33 Q5 18 18 3 Z" fill="currentColor"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.moveTo(0, -r * 1.35);
      p.quadraticCurveTo(r * 0.95, 0, 0, r * 1.35);
      p.quadraticCurveTo(-r * 0.95, 0, 0, -r * 1.35);
      p.closePath();
      return p;
    },
  },
  {
    id: "diamond",
    name: "Diamond",
    zh: "几何菱形",
    svg: `<svg viewBox="0 0 36 36"><polygon points="18,3 31,18 18,33 5,18" fill="currentColor"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.moveTo(0, -r * 1.25);
      p.lineTo(r * 0.9, 0);
      p.lineTo(0, r * 1.25);
      p.lineTo(-r * 0.9, 0);
      p.closePath();
      return p;
    },
  },
  {
    id: "arch",
    name: "Roman Arch",
    zh: "建筑拱门",
    svg: `<svg viewBox="0 0 36 36"><path d="M7 32 V17 A11 11 0 0 1 29 17 V32 Z" fill="currentColor"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.moveTo(-r * 0.78, r);
      p.lineTo(-r * 0.78, -r * 0.1);
      p.arc(0, -r * 0.1, r * 0.78, Math.PI, 0);
      p.lineTo(r * 0.78, r);
      p.closePath();
      return p;
    },
  },
  {
    id: "ring",
    name: "Inlay Ring",
    zh: "圆环嵌花",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" stroke-width="5"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.arc(0, 0, r, 0, Math.PI * 2);
      p.moveTo(r * 0.56, 0);
      p.arc(0, 0, r * 0.56, 0, Math.PI * 2, true);
      return p;
    },
    fillRule: "evenodd",
  },
  {
    id: "strip",
    name: "Brass Inlay Bar",
    zh: "金属嵌条",
    svg: `<svg viewBox="0 0 36 36"><rect x="4" y="14" width="28" height="8" rx="1" fill="currentColor"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.rect(-r * 1.4, -r * 0.18, r * 2.8, r * 0.36);
      return p;
    },
  },
  {
    id: "triangle",
    name: "Corner Wedge",
    zh: "角部三角",
    cornerAnchored: true,
    svg: `<svg viewBox="0 0 36 36"><polygon points="4,4 32,4 4,32" fill="currentColor"/></svg>`,
    buildPath(r) {
      // Right-angle apex anchored directly at (0, 0) so 4 corners meet into a clean diamond in 3x3 Tile!
      const p = new Path2D();
      p.moveTo(0, 0);
      p.lineTo(r * 1.45, 0);
      p.lineTo(0, r * 1.45);
      p.closePath();
      return p;
    },
  },
  {
    id: "circle",
    name: "Cabochon Dot",
    zh: "圆形镶点",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="12" fill="currentColor"/></svg>`,
    buildPath(r) {
      const p = new Path2D();
      p.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      return p;
    },
  },
];

/**
 * Fits a single mathematically pure Quadratic Bezier (p0, ctrl, p1) from raw mouse points
 * so every user-drawn arc is 100% smooth and architectural (zero hand-shake wobble).
 */
function fitArchitecturalArc(rawPoints) {
  if (!rawPoints || rawPoints.length < 2) return null;
  const p0 = { ...rawPoints[0] };
  const p1 = { ...rawPoints[rawPoints.length - 1] };
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const chordLen = Math.hypot(dx, dy);
  if (chordLen < 0.015) return null;

  // Find point of maximum perpendicular deviation from chord p0 -> p1
  let maxDist = -1;
  let peak = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
  for (let i = 1; i < rawPoints.length - 1; i++) {
    const pt = rawPoints[i];
    const dist = Math.abs((pt.x - p0.x) * dy - (pt.y - p0.y) * dx) / chordLen;
    if (dist > maxDist) {
      maxDist = dist;
      peak = pt;
    }
  }

  // Compute exact Bezier control point so curve passes smoothly through peak at t=0.5
  const ctrl =
    maxDist > 0.008
      ? {
          x: 2 * peak.x - 0.5 * (p0.x + p1.x),
          y: 2 * peak.y - 0.5 * (p0.y + p1.y),
        }
      : {
          x: (p0.x + p1.x) / 2,
          y: (p0.y + p1.y) / 2,
        };

  return { p0, ctrl, p1 };
}

/**
 * Builds a razor-sharp architectural waterjet stone/brass inlay ribbon Path2D along a Bezier arc:
 * - Free-floating ends taper cleanly into sharp architectural scroll/blade points (NO round marker-pen tips!).
 * - Ends snapped to symmetry axes (0 or 0.5) stay full-width flat-cut so mirrored arcs fuse seamlessly!
 */
function buildWaterjetArcRibbon(arc, S, baseWidth) {
  const { p0, ctrl, p1 } = arc;
  const steps = 44;
  const halfMax = Math.max(3, (baseWidth || 0.022) * S * 0.5);

  const isOnAxis = (pt) => pt.x <= 0.006 || pt.x >= 0.494 || pt.y <= 0.006 || pt.y >= 0.494;
  const taperStart = !isOnAxis(p0);
  const taperEnd = !isOnAxis(p1);

  const leftPts = [];
  const rightPts = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;

    // Exact point on Quadratic Bezier
    const x = (mt * mt * p0.x + 2 * mt * t * ctrl.x + t * t * p1.x) * S;
    const y = (mt * mt * p0.y + 2 * mt * t * ctrl.y + t * t * p1.y) * S;

    // Exact tangent derivative
    let tx = 2 * mt * (ctrl.x - p0.x) + 2 * t * (p1.x - ctrl.x);
    let ty = 2 * mt * (ctrl.y - p0.y) + 2 * t * (p1.y - ctrl.y);
    const tLen = Math.hypot(tx, ty) || 1;
    tx /= tLen;
    ty /= tLen;

    // Unit normal
    const nx = -ty;
    const ny = tx;

    // Crisp architectural waterjet lancet/blade taper (razor-sharp pointed tips when free-floating, seamless full-width on axes)
    let wFactor = 1.0;
    if (taperStart && t < 0.32) {
      const u = t / 0.32;
      wFactor = Math.min(wFactor, Math.pow(u, 0.78));
    }
    if (taperEnd && t > 0.68) {
      const u = (1 - t) / 0.32;
      wFactor = Math.min(wFactor, Math.pow(u, 0.78));
    }

    const hw = halfMax * wFactor;
    leftPts.push([x + nx * hw, y + ny * hw]);
    rightPts.push([x - nx * hw, y - ny * hw]);
  }

  const path = new Path2D();
  path.moveTo(leftPts[0][0], leftPts[0][1]);
  for (let i = 1; i < leftPts.length; i++) path.lineTo(leftPts[i][0], leftPts[i][1]);
  for (let i = rightPts.length - 1; i >= 0; i--) path.lineTo(rightPts[i][0], rightPts[i][1]);
  path.closePath();
  return path;
}

/**
 * Renders the Blank Canvas 1/4-Quadrant Symmetric Composition.
 * Every element placed at normalized (x, y) in [0..1] is automatically mirrored
 * across all 4 quadrants: (x, y), (1-x, y), (x, 1-y), (1-x, 1-y) with matching flip!
 * This guarantees mathematical 4-way symmetry AND seamless 3x3 tiling!
 */
function renderBlankComposer(canvas, cfg, options = {}) {
  const ctx = canvas.getContext("2d");
  const S = canvas.width;
  const seamAlpha = [0, 0.24, 0.45, 0.7][cfg.seamLevel ?? 1];
  const showGuides = options.showGuides !== false;

  ctx.clearRect(0, 0, S, S);

  // 1. Whole-slab continuous base marble
  ctx.fillStyle = window.StoneEngine.getContinuousFill(ctx, cfg.baseStone, S, cfg.bookmatch);
  ctx.fillRect(0, 0, S, S);

  // 2. Render each element mirrored across all 4 quadrants
  const mirrors = [
    { sx: 1, sy: 1, tx: 0, ty: 0 },
    { sx: -1, sy: 1, tx: S, ty: 0 },
    { sx: 1, sy: -1, tx: 0, ty: S },
    { sx: -1, sy: -1, tx: S, ty: S },
  ];

  cfg.elements.forEach((el) => {
    const isSelected = showGuides && cfg.selectedElementId === el.id;
    const isHovered = showGuides && options.hoverElementId === el.id;
    const fill = window.StoneEngine.getContinuousFill(ctx, el.stoneId, S, cfg.bookmatch);

    mirrors.forEach((m, mi) => {
      ctx.save();
      // Mirror coordinate transform around canvas center
      ctx.translate(m.tx, m.ty);
      ctx.scale(m.sx, m.sy);

      if (el.kind === "curve") {
        // Pure mathematical Bezier waterjet ribbon with razor-sharp architectural ends
        const arc = el.arc || fitArchitecturalArc(el.points);
        if (arc) {
          const ribbon = buildWaterjetArcRibbon(arc, S, el.width || 0.024);
          ctx.fillStyle = fill;
          ctx.fill(ribbon);

          if (seamAlpha > 0) {
            ctx.strokeStyle = `rgba(18, 15, 12, ${seamAlpha})`;
            ctx.lineWidth = Math.max(1.1, S * 0.0024);
            ctx.stroke(ribbon);
          }

          if ((isSelected || isHovered) && mi === 0) {
            ctx.strokeStyle = isSelected ? "rgba(232, 198, 134, 0.98)" : "rgba(232, 198, 134, 0.65)";
            ctx.lineWidth = isSelected ? 3 : 2;
            ctx.stroke(ribbon);
          }
        }
      } else {
        // Geometric waterjet shape
        const def = CREATE_ELEMENTS.find((d) => d.id === el.shape) || CREATE_ELEMENTS[0];
        const px = el.x * S;
        const py = el.y * S;
        const rad = (el.size || 0.12) * S;
        ctx.translate(px, py);
        ctx.rotate((el.rot || 0) * (Math.PI / 180));

        const path = def.buildPath(rad);
        ctx.fillStyle = fill;
        ctx.fill(path, def.fillRule || "nonzero");

        if (seamAlpha > 0) {
          ctx.strokeStyle = `rgba(18, 15, 12, ${seamAlpha})`;
          ctx.lineWidth = Math.max(1.2, S * 0.0026);
          ctx.stroke(path);
        }

        if ((isSelected || isHovered) && mi === 0) {
          ctx.strokeStyle = isSelected ? "rgba(232, 198, 134, 0.98)" : "rgba(232, 198, 134, 0.65)";
          ctx.lineWidth = isSelected ? 3.2 : 2;
          ctx.stroke(path);
        }
      }
      ctx.restore();
    });
  });

  // 3. Optional subtle 1/4 quadrant symmetry guide + optional 45° Diagonal Alignment Guide
  if (showGuides) {
    ctx.save();
    ctx.strokeStyle = "rgba(214, 178, 114, 0.32)";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(S / 2, 0); ctx.lineTo(S / 2, S);
    ctx.moveTo(0, S / 2); ctx.lineTo(S, S / 2);
    ctx.stroke();

    // Optional 45° diagonal alignment guide inside creation quadrant (when user enables Diagonal Snap)
    if (cfg.diagSnap) {
      ctx.strokeStyle = "rgba(214, 178, 114, 0.42)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(S / 2, S / 2);
      ctx.stroke();
    }

    // Active snap feedback indicator (shows exact corner/diagonal lock while dragging)
    if (options.snapBadge) {
      const { x, y } = options.snapBadge;
      ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(235, 198, 128, 0.92)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x * S, y * S, 9, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Subtle highlight frame around top-left 1/4 creation quadrant
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(214, 178, 114, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(2, 2, S / 2 - 2, S / 2 - 2);
    ctx.restore();
  }

  // 4. Polished sheen
  if (cfg.finish === "polished") {
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, "rgba(255,255,255,0.12)");
    g.addColorStop(0.45, "rgba(255,255,255,0)");
    g.addColorStop(0.55, "rgba(255,255,255,0.06)");
    g.addColorStop(1, "rgba(0,0,0,0.04)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
}

/**
 * Hit-test elements in the Blank Canvas (folds click into top-left 1/4 quadrant so clicking any mirrored copy works too!)
 */
function hitTestBlankElement(elements, normX, normY) {
  // Fold into top-left 1/4 quadrant [0..0.5, 0..0.5]
  const qx = normX > 0.5 ? 1 - normX : normX;
  const qy = normY > 0.5 ? 1 - normY : normY;

  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.kind === "curve") {
      const arc = el.arc || fitArchitecturalArc(el.points);
      if (arc) {
        const hitDist = Math.max(0.032, (el.width || 0.024) * 1.3);
        for (let s = 0; s <= 24; s++) {
          const t = s / 24, mt = 1 - t;
          const bx = mt * mt * arc.p0.x + 2 * mt * t * arc.ctrl.x + t * t * arc.p1.x;
          const by = mt * mt * arc.p0.y + 2 * mt * t * arc.ctrl.y + t * t * arc.p1.y;
          if (Math.hypot(bx - qx, by - qy) < hitDist) return el;
        }
      }
    } else {
      const def = CREATE_ELEMENTS.find((d) => d.id === el.shape);
      const ex = el.x > 0.5 ? 1 - el.x : el.x;
      const ey = el.y > 0.5 ? 1 - el.y : el.y;
      if (def && def.cornerAnchored) {
        // Quarter Arc / Corner Wedge spans positively from (ex, ey) into (ex + r, ey + r)
        const r = (el.size || 0.13) * 1.45;
        if (qx >= ex - 0.03 && qx <= ex + r && qy >= ey - 0.03 && qy <= ey + r && Math.hypot(qx - ex, qy - ey) <= r * 1.05) {
          return el;
        }
      } else if (Math.hypot(ex - qx, ey - qy) <= Math.max(0.05, (el.size || 0.12) * 1.05)) {
        return el;
      }
    }
  }
  return null;
}

/* =========================================================
   PART 2: 10 CURATED ARCHITECTURAL PRESETS (WITH LIVE SCULPTING)
   ========================================================= */

const ARCHITECTURES = [
  {
    id: "rosette",
    name: "Compass Rosette",
    zh: "星芒花瓣",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Outer Ring", zh: "外环结构" },
      { key: "primary", name: "Main Motif", zh: "主星花瓣" },
      { key: "secondary", name: "Inner Layer", zh: "内层叠纹" },
      { key: "accent", name: "Brass Core", zh: "金属镶嵌" },
    ],
    buildRegions(S, p) {
      const cx = S / 2, cy = S / 2;
      const n = Math.round(p.rays);
      const curve = p.curve;
      const scale = p.scale;

      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D();
      const ringR = S * 0.44 * Math.min(1.04, scale + 0.08);
      const innerRingR = ringR - S * 0.052;
      if (curve < 0.35) {
        const sides = Math.max(8, n);
        for (let i = 0; i < sides; i++) {
          const a = (i * Math.PI * 2) / sides + Math.PI / sides;
          const x = cx + Math.cos(a) * ringR, y = cy + Math.sin(a) * ringR;
          i === 0 ? outer.moveTo(x, y) : outer.lineTo(x, y);
        }
        outer.closePath();
      } else {
        outer.arc(cx, cy, ringR, 0, Math.PI * 2);
      }
      outer.moveTo(cx + innerRingR, cy);
      outer.arc(cx, cy, innerRingR, 0, Math.PI * 2, true);

      const primary = new Path2D();
      const R = S * 0.37 * scale, rIn = R * (0.34 + curve * 0.12);
      for (let i = 0; i < n; i++) {
        const a0 = (i * Math.PI * 2) / n - Math.PI / 2;
        const aMid = a0 + Math.PI / n;
        const tipX = cx + Math.cos(a0) * R, tipY = cy + Math.sin(a0) * R;
        const valX = cx + Math.cos(aMid) * rIn, valY = cy + Math.sin(aMid) * rIn;
        if (curve < 0.05) {
          i === 0 ? primary.moveTo(tipX, tipY) : primary.lineTo(tipX, tipY);
          primary.lineTo(valX, valY);
        } else {
          const prevMid = a0 - Math.PI / n;
          const startX = cx + Math.cos(prevMid) * rIn, startY = cy + Math.sin(prevMid) * rIn;
          const bulgeR = R * (0.58 + curve * 0.42);
          const cp1a = prevMid + (Math.PI / n) * (0.55 - curve * 0.25);
          const cp2a = a0 + (Math.PI / n) * (0.45 + curve * 0.25);
          if (i === 0) primary.moveTo(startX, startY);
          primary.quadraticCurveTo(cx + Math.cos(cp1a) * bulgeR, cy + Math.sin(cp1a) * bulgeR, tipX, tipY);
          primary.quadraticCurveTo(cx + Math.cos(cp2a) * bulgeR, cy + Math.sin(cp2a) * bulgeR, valX, valY);
        }
      }
      primary.closePath();

      const secondary = new Path2D();
      const R2 = R * 0.56, r2In = R2 * 0.46;
      for (let i = 0; i < n; i++) {
        const a0 = (i * Math.PI * 2) / n - Math.PI / 2 + Math.PI / n;
        const aMid = a0 + Math.PI / n;
        const x0 = cx + Math.cos(a0) * R2, y0 = cy + Math.sin(a0) * R2;
        const xm = cx + Math.cos(aMid) * r2In, ym = cy + Math.sin(aMid) * r2In;
        i === 0 ? secondary.moveTo(x0, y0) : secondary.lineTo(x0, y0);
        secondary.lineTo(xm, ym);
      }
      secondary.closePath();

      const accent = new Path2D();
      const cR = S * 0.075 * scale;
      curve < 0.4
        ? (accent.moveTo(cx, cy - cR), accent.lineTo(cx + cR, cy), accent.lineTo(cx, cy + cR), accent.lineTo(cx - cR, cy), accent.closePath())
        : accent.arc(cx, cy, cR, 0, Math.PI * 2);

      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "evenodd" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "arches",
    name: "Palazzo Arches",
    zh: "宫廷拱廊",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Outer Arch", zh: "外层拱带" },
      { key: "primary", name: "Main Fan", zh: "主扇拱面" },
      { key: "secondary", name: "Core Arch", zh: "内芯拱石" },
      { key: "accent", name: "Keystone", zh: "金属嵌点" },
    ],
    buildRegions(S, p) {
      const field = new Path2D(); field.rect(0, 0, S, S);
      const cols = p.rays >= 10 ? 3 : 2, cell = S / cols;
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const rScale = 0.42 + p.scale * 0.2;
      const addArch = (path, cx, cy, rad) => {
        if (p.curve > 0.5) {
          path.moveTo(cx + rad, cy); path.arc(cx, cy, rad, 0, Math.PI * 2);
        } else {
          const k = rad * (0.45 + p.curve);
          path.moveTo(cx, cy - rad);
          path.quadraticCurveTo(cx + k, cy - k, cx + rad, cy);
          path.quadraticCurveTo(cx + k, cy + k, cx, cy + rad);
          path.quadraticCurveTo(cx - k, cy + k, cx - rad, cy);
          path.quadraticCurveTo(cx - k, cy - k, cx, cy - rad);
          path.closePath();
        }
      };
      for (let r = 0; r <= cols; r++) for (let c = 0; c <= cols; c++) {
        addArch(outer, c * cell, r * cell, cell * 0.48 * rScale);
        addArch(primary, c * cell, r * cell, cell * 0.36 * rScale);
        addArch(secondary, c * cell, r * cell, cell * 0.22 * rScale);
        addArch(accent, c * cell, r * cell, cell * 0.08 * rScale);
      }
      for (let r = 0; r < cols; r++) for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cell, cy = (r + 0.5) * cell;
        addArch(outer, cx, cy, cell * 0.46 * rScale);
        addArch(primary, cx, cy, cell * 0.34 * rScale);
        addArch(secondary, cx, cy, cell * 0.18 * rScale);
        addArch(accent, cx, cy, cell * 0.07 * rScale);
      }
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "lattice",
    name: "Venetian Lattice",
    zh: "威尼斯菱格",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Lattice Band", zh: "格带框线" },
      { key: "primary", name: "Main Diamonds", zh: "主菱形石" },
      { key: "secondary", name: "Inset Lozenge", zh: "内嵌菱片" },
      { key: "accent", name: "Node Jewels", zh: "金属星点" },
    ],
    buildRegions(S, p) {
      const field = new Path2D(); field.rect(0, 0, S, S);
      const gridN = p.rays >= 11 ? 3 : 2, step = S / gridN;
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const addDia = (path, cx, cy, rad, rd) => {
        if (rd < 0.15) {
          path.moveTo(cx, cy - rad); path.lineTo(cx + rad, cy); path.lineTo(cx, cy + rad); path.lineTo(cx - rad, cy); path.closePath();
        } else {
          const k = rad * rd * 0.55;
          path.moveTo(cx, cy - rad);
          path.quadraticCurveTo(cx + k, cy - k, cx + rad, cy);
          path.quadraticCurveTo(cx + k, cy + k, cx, cy + rad);
          path.quadraticCurveTo(cx - k, cy + k, cx - rad, cy);
          path.quadraticCurveTo(cx - k, cy - k, cx, cy - rad);
          path.closePath();
        }
      };
      for (let r = 0; r < gridN; r++) for (let c = 0; c < gridN; c++) {
        const cx = (c + 0.5) * step, cy = (r + 0.5) * step;
        addDia(outer, cx, cy, step * 0.49, p.curve * 0.4);
        addDia(primary, cx, cy, step * 0.41 * p.scale, p.curve * 0.7);
        addDia(secondary, cx, cy, step * 0.22 * p.scale, p.curve);
      }
      for (let r = 0; r <= gridN; r++) for (let c = 0; c <= gridN; c++) {
        addDia(accent, c * step, r * step, step * 0.09, p.curve * 0.5);
      }
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "interlace",
    name: "Atelier Interlace",
    zh: "建筑交织",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Outer Frame", zh: "正向交织框" },
      { key: "primary", name: "Rotated Frame", zh: "斜向交织框" },
      { key: "secondary", name: "Center Core", zh: "中心核心" },
      { key: "accent", name: "Brass Studs", zh: "角部金属钉" },
    ],
    buildRegions(S, p) {
      const cx = S / 2, cy = S / 2;
      const field = new Path2D(); field.rect(0, 0, S, S);
      const addHollow = (path, hs, thick, deg, rad) => {
        [hs, Math.max(8, hs - thick)].forEach((h) => {
          const m = new DOMMatrix().translate(cx, cy).rotate(deg);
          const sub = new Path2D();
          sub.roundRect(-h, -h, h * 2, h * 2, rad * h);
          path.addPath(sub, m);
        });
      };
      const hs = S * 0.34 * p.scale, thick = S * (0.055 + (p.rays / 16) * 0.04);
      const outer = new Path2D(); addHollow(outer, hs, thick, 0, p.curve * 0.75);
      const primary = new Path2D(); addHollow(primary, hs, thick, 45, p.curve * 0.75);
      const secondary = new Path2D();
      const cr = S * 0.14 * p.scale;
      p.curve > 0.45 ? secondary.arc(cx, cy, cr, 0, Math.PI * 2) : (secondary.moveTo(cx, cy - cr), secondary.lineTo(cx + cr, cy), secondary.lineTo(cx, cy + cr), secondary.lineTo(cx - cr, cy), secondary.closePath());
      const accent = new Path2D(), d = S * 0.36, pr = S * 0.032;
      [[cx - d, cy - d], [cx + d, cy - d], [cx + d, cy + d], [cx - d, cy + d], [cx, cy]].forEach(([x, y]) => {
        accent.moveTo(x + pr, y); accent.arc(x, y, pr, 0, Math.PI * 2);
      });
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "evenodd" },
        { key: "primary", path: primary, fillRule: "evenodd" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "milanese",
    name: "Milanese Weave",
    zh: "米兰编织",
    zones: [
      { key: "field", name: "Horizontal", zh: "横向主条" },
      { key: "outer", name: "Vertical", zh: "纵向主条" },
      { key: "primary", name: "Key Squares", zh: "角点方砖" },
      { key: "secondary", name: "Inner Frame", zh: "内嵌方片" },
      { key: "accent", name: "Brass Pins", zh: "金属嵌点" },
    ],
    buildRegions(S, p) {
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const cell = S / 2;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        if ((r + c) % 2 === 1) outer.rect(c * cell, r * cell, cell, cell);
      }
      const q = S * 0.095 * p.scale;
      [[0,0],[S/2,0],[S,0],[0,S/2],[S/2,S/2],[S,S/2],[0,S],[S/2,S],[S,S]].forEach(([x, y]) => {
        primary.rect(x - q, y - q, q * 2, q * 2);
        secondary.rect(x - q * 0.62, y - q * 0.62, q * 1.24, q * 1.24);
        accent.rect(x - q * 0.28, y - q * 0.28, q * 0.56, q * 0.56);
      });
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "deco-fan",
    name: "Art Deco Fan",
    zh: "装饰艺术扇纹",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Outer Arc", zh: "外层扇弧" },
      { key: "primary", name: "Mid Fan", zh: "中层扇面" },
      { key: "secondary", name: "Inner Fan", zh: "内层扇芯" },
      { key: "accent", name: "Brass Rays", zh: "金属射线" },
    ],
    buildRegions(S, p) {
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const centers = [[S / 2, S], [0, S / 2], [S, S / 2], [S / 2, 0]];
      const R = S * 0.48 * p.scale;
      centers.forEach(([cx, cy]) => {
        outer.moveTo(cx + R, cy); outer.arc(cx, cy, R, 0, Math.PI * 2);
        primary.moveTo(cx + R * 0.78, cy); primary.arc(cx, cy, R * 0.78, 0, Math.PI * 2);
        secondary.moveTo(cx + R * 0.42, cy); secondary.arc(cx, cy, R * 0.42, 0, Math.PI * 2);
        accent.moveTo(cx + R * 0.16, cy); accent.arc(cx, cy, R * 0.16, 0, Math.PI * 2);
      });
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "roman-octagon",
    name: "Roman Octagon",
    zh: "罗马八角拼花",
    zones: [
      { key: "field", name: "Octagon Field", zh: "八角主体" },
      { key: "outer", name: "Corner Cabochon", zh: "角部菱砖" },
      { key: "primary", name: "Center Cross", zh: "中心十字" },
      { key: "secondary", name: "Inner Frame", zh: "内框装饰" },
      { key: "accent", name: "Brass Center", zh: "金属圆心" },
    ],
    buildRegions(S, p) {
      const cx = S / 2, cy = S / 2;
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const cSize = S * 0.22 * p.scale;
      [[0,0],[S,0],[S,S],[0,S]].forEach(([x, y]) => {
        const dx = x === 0 ? 1 : -1, dy = y === 0 ? 1 : -1;
        outer.moveTo(x, y); outer.lineTo(x + dx * cSize, y); outer.lineTo(x, y + dy * cSize); outer.closePath();
      });
      const arm = S * 0.31 * p.scale, th = S * 0.11;
      primary.moveTo(cx - th, cy - arm); primary.lineTo(cx + th, cy - arm); primary.lineTo(cx + th, cy - th);
      primary.lineTo(cx + arm, cy - th); primary.lineTo(cx + arm, cy + th); primary.lineTo(cx + th, cy + th);
      primary.lineTo(cx + th, cy + arm); primary.lineTo(cx - th, cy + arm); primary.lineTo(cx - th, cy + th);
      primary.lineTo(cx - arm, cy + th); primary.lineTo(cx - arm, cy - th); primary.lineTo(cx - th, cy - th); primary.closePath();
      const sr = S * 0.15 * p.scale;
      secondary.moveTo(cx, cy - sr); secondary.lineTo(cx + sr, cy); secondary.lineTo(cx, cy + sr); secondary.lineTo(cx - sr, cy); secondary.closePath();
      accent.arc(cx, cy, S * 0.055, 0, Math.PI * 2);
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "chevron",
    name: "Chevron Brass",
    zh: "法式人字金属拼",
    zones: [
      { key: "field", name: "Left Planks", zh: "左向石条" },
      { key: "outer", name: "Right Planks", zh: "右向石条" },
      { key: "primary", name: "Contrast Band", zh: "跳色石条" },
      { key: "secondary", name: "Secondary Band", zh: "辅助石条" },
      { key: "accent", name: "Brass Spine", zh: "黄铜中脊" },
    ],
    buildRegions(S, p) {
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const rows = p.rays >= 10 ? 6 : 4, rh = S / rows, half = S / 2;
      for (let i = -1; i <= rows; i++) {
        const y = i * rh;
        const targetL = i % 2 === 0 ? primary : field;
        targetL.moveTo(0, y + rh * 0.5); targetL.lineTo(half, y); targetL.lineTo(half, y + rh); targetL.lineTo(0, y + rh * 1.5); targetL.closePath();
        const targetR = i % 2 === 0 ? outer : secondary;
        targetR.moveTo(half, y); targetR.lineTo(S, y + rh * 0.5); targetR.lineTo(S, y + rh * 1.5); targetR.lineTo(half, y + rh); targetR.closePath();
      }
      const bw = S * 0.022;
      accent.rect(half - bw / 2, 0, bw, S);
      accent.rect(0, 0, bw / 2, S);
      accent.rect(S - bw / 2, 0, bw / 2, S);
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "quatrefoil",
    name: "Moorish Quatrefoil",
    zh: "四叶草建筑窗花",
    zones: [
      { key: "field", name: "Base Slab", zh: "整板底石" },
      { key: "outer", name: "Outer Foil", zh: "外层四叶" },
      { key: "primary", name: "Inner Foil", zh: "主四叶瓣" },
      { key: "secondary", name: "Center Diamond", zh: "中心菱形" },
      { key: "accent", name: "Brass Pin", zh: "金属圆心" },
    ],
    buildRegions(S, p) {
      const cx = S / 2, cy = S / 2;
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D(), primary = new Path2D(), secondary = new Path2D(), accent = new Path2D();
      const addFoil = (path, off, r) => {
        [[cx, cy - off], [cx + off, cy], [cx, cy + off], [cx - off, cy]].forEach(([x, y]) => {
          path.moveTo(x + r, y); path.arc(x, y, r, 0, Math.PI * 2);
        });
        path.rect(cx - off, cy - off, off * 2, off * 2);
      };
      addFoil(outer, S * 0.19 * p.scale, S * 0.21 * p.scale);
      addFoil(primary, S * 0.14 * p.scale, S * 0.155 * p.scale);
      const dr = S * 0.14 * p.scale;
      secondary.moveTo(cx, cy - dr); secondary.lineTo(cx + dr, cy); secondary.lineTo(cx, cy + dr); secondary.lineTo(cx - dr, cy); secondary.closePath();
      accent.arc(cx, cy, S * 0.05, 0, Math.PI * 2);
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "nonzero" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "nonzero" },
      ];
    },
  },
  {
    id: "grand-frame",
    name: "Grand Coffered",
    zh: "古典藻井框",
    zones: [
      { key: "field", name: "Outer Field", zh: "外层底板" },
      { key: "outer", name: "Main Band", zh: "主框波导" },
      { key: "primary", name: "Inner Panel", zh: "内芯方板" },
      { key: "secondary", name: "Center Diamond", zh: "中心菱形" },
      { key: "accent", name: "Brass Line", zh: "金属嵌线" },
    ],
    buildRegions(S, p) {
      const cx = S / 2, cy = S / 2;
      const field = new Path2D(); field.rect(0, 0, S, S);
      const outer = new Path2D();
      const m1 = S * 0.12, m2 = S * 0.22;
      outer.rect(m1, m1, S - m1 * 2, S - m1 * 2);
      outer.rect(m2, m2, S - m2 * 2, S - m2 * 2);
      const primary = new Path2D();
      const m3 = S * 0.26;
      primary.rect(m3, m3, S - m3 * 2, S - m3 * 2);
      const secondary = new Path2D();
      const dr = S * 0.18 * p.scale;
      secondary.moveTo(cx, cy - dr); secondary.lineTo(cx + dr, cy); secondary.lineTo(cx, cy + dr); secondary.lineTo(cx - dr, cy); secondary.closePath();
      const accent = new Path2D();
      const a1 = S * 0.232, a2 = S * 0.248;
      accent.rect(a1, a1, S - a1 * 2, S - a1 * 2);
      accent.rect(a2, a2, S - a2 * 2, S - a2 * 2);
      return [
        { key: "field", path: field, fillRule: "nonzero" },
        { key: "outer", path: outer, fillRule: "evenodd" },
        { key: "primary", path: primary, fillRule: "nonzero" },
        { key: "secondary", path: secondary, fillRule: "nonzero" },
        { key: "accent", path: accent, fillRule: "evenodd" },
      ];
    },
  },
];

function buildBorderRegion(S, borderStyle) {
  if (!borderStyle || borderStyle === "none") return null;
  const pad = Math.round(S * 0.068);
  const path = new Path2D();
  path.rect(0, 0, S, S);
  path.rect(pad, pad, S - pad * 2, S - pad * 2);
  return { key: "outer", path, fillRule: "evenodd", pad };
}

function renderSculptedPattern(canvas, cfg, hoverKey = null) {
  const ctx = canvas.getContext("2d");
  const S = canvas.width;
  const arch = ARCHITECTURES.find((a) => a.id === cfg.archId) || ARCHITECTURES[0];
  const regions = arch.buildRegions(S, cfg.params);
  const seamAlpha = [0, 0.24, 0.46, 0.72][cfg.seamLevel ?? 1];

  ctx.clearRect(0, 0, S, S);

  regions.forEach((reg) => {
    const stoneId = cfg.zones[reg.key] || "bianco-carrara";
    ctx.fillStyle = window.StoneEngine.getContinuousFill(ctx, stoneId, S, cfg.bookmatch);
    ctx.fill(reg.path, reg.fillRule);

    if (reg.key !== "field" && seamAlpha > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(18, 15, 12, ${seamAlpha})`;
      ctx.lineWidth = Math.max(1.2, S * 0.0028);
      ctx.stroke(reg.path);
      ctx.restore();
    }

    if (hoverKey && reg.key === hoverKey) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 250, 238, 0.14)";
      ctx.fill(reg.path, reg.fillRule);
      ctx.strokeStyle = "rgba(214, 178, 114, 0.95)";
      ctx.lineWidth = Math.max(2.5, S * 0.0045);
      ctx.stroke(reg.path);
      ctx.restore();
    }
  });

  const border = buildBorderRegion(S, cfg.borderStyle);
  if (border) {
    const bStone = cfg.borderStyle === "brass" ? "brushed-brass" : cfg.zones.outer || "nero-marquina";
    ctx.fillStyle = window.StoneEngine.getContinuousFill(ctx, bStone, S, cfg.bookmatch);
    ctx.fill(border.path, "evenodd");
    if (cfg.borderStyle === "double") {
      ctx.strokeStyle = window.StoneEngine.getContinuousFill(ctx, "brushed-brass", S, false);
      ctx.lineWidth = Math.max(3, border.pad * 0.16);
      ctx.strokeRect(border.pad * 0.62, border.pad * 0.62, S - border.pad * 1.24, S - border.pad * 1.24);
    }
    if (seamAlpha > 0) {
      ctx.strokeStyle = `rgba(18, 15, 12, ${seamAlpha})`;
      ctx.lineWidth = Math.max(1.2, S * 0.0026);
      ctx.strokeRect(border.pad, border.pad, S - border.pad * 2, S - border.pad * 2);
    }
  }

  if (cfg.finish === "polished") {
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, "rgba(255,255,255,0.13)");
    g.addColorStop(0.45, "rgba(255,255,255,0)");
    g.addColorStop(0.55, "rgba(255,255,255,0.07)");
    g.addColorStop(1, "rgba(0,0,0,0.05)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }

  return regions;
}

function hitTestRegion(canvas, regions, x, y) {
  const ctx = canvas.getContext("2d");
  for (let i = regions.length - 1; i >= 0; i--) {
    const r = regions[i];
    if (ctx.isPointInPath(r.path, x, y, r.fillRule)) return r.key;
  }
  return "field";
}

function generatePbrMaps(diffuseCanvas) {
  const w = diffuseCanvas.width, h = diffuseCanvas.height;
  const src = diffuseCanvas.getContext("2d").getImageData(0, 0, w, h).data;
  const normalCanvas = document.createElement("canvas"); normalCanvas.width = w; normalCanvas.height = h;
  const nCtx = normalCanvas.getContext("2d"), nImg = nCtx.createImageData(w, h), nd = nImg.data;
  const roughCanvas = document.createElement("canvas"); roughCanvas.width = w; roughCanvas.height = h;
  const rCtx = roughCanvas.getContext("2d"), rImg = rCtx.createImageData(w, h), rd = rImg.data;
  const luma = (idx) => (src[idx] * 0.299 + src[idx + 1] * 0.587 + src[idx + 2] * 0.114) / 255;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const xl = (y * w + Math.max(0, x - 1)) * 4;
      const xr = (y * w + Math.min(w - 1, x + 1)) * 4;
      const yu = (Math.max(0, y - 1) * w + x) * 4;
      const yd = (Math.min(h - 1, y + 1) * w + x) * 4;
      const dx = (luma(xr) - luma(xl)) * 2.5;
      const dy = (luma(yd) - luma(yu)) * 2.5;
      const len = Math.sqrt(dx * dx + dy * dy + 1) || 1;
      nd[i] = Math.round(((dx / len) * 0.5 + 0.5) * 255);
      nd[i + 1] = Math.round(((dy / len) * 0.5 + 0.5) * 255);
      nd[i + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      nd[i + 3] = 255;
      const edge = Math.min(1, Math.abs(dx) + Math.abs(dy));
      const rVal = Math.round(Math.min(255, 72 + edge * 145 + (1 - luma(i)) * 32));
      rd[i] = rVal; rd[i + 1] = rVal; rd[i + 2] = rVal; rd[i + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  return { normalCanvas, roughCanvas };
}

/**
 * Real Architectural Room Base Plates & Exact 1-Point Perspective Floor Compositor
 * Projects ANY live user-designed pattern onto fixed, proportion-accurate real photographs
 * with true mathematical 1/Z perspective foreshortening + original photograph sunlight & shadows.
 */

const ROOM_PLATES = {
  loft: {
    id: "loft",
    type: "homography",
    aspect: 16 / 9,
    src: "./assets/loft_bg.jpg",
    fgSrc: "./assets/loft_fg.png",
    colsByMode: { centerpiece: 3, carpet: 5, full: 6 },
    rowsByMode: { centerpiece: 3, carpet: 5, full: 6 },
    quad: [
      [365 / 1024, 342 / 576], // TL (Back-center behind sofa)
      [775 / 1024, 376 / 576], // TR (Right corner near column)
      [596 / 1024, 600 / 576], // BR (Bottom-front corner)
      [6 / 1024, 422 / 576],   // BL (Left corner near window)
    ],
    shadows: [
      [575, 405, 92, 16, 0.08],
      [395, 402, 74, 15, 0.10],
      [275, 466, 62, 16, -0.10],
      [142, 428, 54, 13, 0.05],
    ],
  },
  estate: {
    id: "estate",
    type: "homography",
    aspect: 16 / 9,
    src: "./assets/estate_bg.jpg",
    fgSrc: "./assets/estate_fg.png",
    colsByMode: { centerpiece: 5, carpet: 7, full: 9 },
    rowsByMode: { centerpiece: 3, carpet: 4, full: 5 },
    // Exact 4 outer corners of the Grand Foyer framed marble carpet
    quad: [
      [322 / 1024, 386 / 576], // TL
      [670 / 1024, 386 / 576], // TR
      [998 / 1024, 557 / 576], // BR
      [15 / 1024, 557 / 576],  // BL
    ],
    shadows: [
      [510, 444, 58, 12, 0.0], // Under round carved foyer table
    ],
  },
};

const loadedPlates = new Map();
const loadedFgPlates = new Map();
const normalizedLightmaps = new Map();

/**
 * Solves exact 3x3 inverse projective homography matrix H_inv mapping
 * destination screen pixel (x, y) -> source texture (u, v) in [0..1].
 */
function solveInverseHomography(dstQuad) {
  // Map unit square (0,0),(1,0),(1,1),(0,1) -> dstQuad (x0,y0)..(x3,y3)
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = dstQuad;
  const src = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const dst = [[x0, y0], [x1, y1], [x2, y2], [x3, y3]];

  // Solve 8x8 linear system A * h = b for inverse homography (dst -> src)
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [X, Y] = dst[i];
    const [u, v] = src[i];
    A.push([X, Y, 1, 0, 0, 0, -u * X, -u * Y]);
    b.push(u);
    A.push([0, 0, 0, X, Y, 1, -v * X, -v * Y]);
    b.push(v);
  }

  // Gaussian elimination with partial pivoting
  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];
    const piv = A[i][i] || 1e-12;
    for (let j = i; j < n; j++) A[i][j] /= piv;
    b[i] /= piv;
    for (let k = 0; k < n; k++) {
      if (k === i) continue;
      const f = A[k][i];
      for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  return [b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], 1];
}

/**
 * Builds the exact SoHo Loft architectural marble rug composition (e.g. 5x5 tiles + dark stone border + brushed brass trim)
 * matching real 600x600mm architectural stone rug proportions.
 */
function buildLoftRugTexture(singleTileCanvas, cols = 5, rows = 5, accentStone = "nero-marquina") {
  const S = 1024;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  const brass = window.StoneEngine.getContinuousFill(ctx, "brushed-brass", S, false);
  const darkBorder = window.StoneEngine.getContinuousFill(ctx, accentStone || "nero-marquina", S, false);

  // Outer brass hairline + dark architectural border band
  ctx.fillStyle = brass;
  ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = darkBorder;
  ctx.fillRect(6, 6, S - 12, S - 12);
  ctx.fillStyle = brass;
  ctx.fillRect(34, 34, S - 68, S - 68);

  const pad = 40;
  const inner = S - pad * 2;
  const cellW = inner / cols;
  const cellH = inner / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.drawImage(singleTileCanvas, pad + col * cellW, pad + r * cellH, cellW, cellH);
    }
  }

  ctx.strokeStyle = "rgba(25, 22, 18, 0.24)";
  ctx.lineWidth = 1.5;
  for (let i = 1; i < cols; i++) {
    ctx.beginPath(); ctx.moveTo(pad + i * cellW, pad); ctx.lineTo(pad + i * cellW, S - pad); ctx.stroke();
  }
  for (let i = 1; i < rows; i++) {
    ctx.beginPath(); ctx.moveTo(pad, pad + i * cellH); ctx.lineTo(S - pad, pad + i * cellH); ctx.stroke();
  }
  return c;
}

/**
 * Renders any 16:9 homography architectural room (SoHo Loft / Grand Foyer)
 * with exact 4-corner perspective projection + daylight sheen + grounded contact shadows + real furniture cutout!
 */
function renderLoftHomographyView(canvas, singleTileCanvas, plate, options = {}) {
  const W = 1024;
  const H = 576;
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }
  const ctx = canvas.getContext("2d");
  const bgImg = loadedPlates.get(plate.id);
  const fgImg = loadedFgPlates.get(plate.id);

  ctx.clearRect(0, 0, W, H);
  if (!bgImg) return;

  ctx.drawImage(bgImg, 0, 0, W, H);

  const mode = options.layoutMode || "carpet";
  const cols = (plate.colsByMode && plate.colsByMode[mode]) || 5;
  const rows = (plate.rowsByMode && plate.rowsByMode[mode]) || 5;
  const rugTex = buildLoftRugTexture(singleTileCanvas, cols, rows, "nero-marquina");
  const tS = rugTex.width;
  const texData = rugTex.getContext("2d").getImageData(0, 0, tS, tS).data;

  const dstQuad = plate.quad.map(([qx, qy]) => [qx * W, qy * H]);
  const Hinv = solveInverseHomography(dstQuad);

  const minX = Math.max(0, Math.floor(Math.min(...dstQuad.map((p) => p[0]))));
  const maxX = Math.min(W - 1, Math.ceil(Math.max(...dstQuad.map((p) => p[0]))));
  const minY = Math.max(0, Math.floor(Math.min(...dstQuad.map((p) => p[1]))));
  const maxY = Math.min(H - 1, Math.ceil(Math.max(...dstQuad.map((p) => p[1]))));

  const outImg = ctx.getImageData(minX, minY, maxX - minX + 1, maxY - minY + 1);
  const od = outImg.data;
  const bw = outImg.width;
  const isPolished = options.finish === "polished";

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const denom = Hinv[6] * x + Hinv[7] * y + 1;
      if (Math.abs(denom) < 1e-6) continue;
      const u = (Hinv[0] * x + Hinv[1] * y + Hinv[2]) / denom;
      const v = (Hinv[3] * x + Hinv[4] * y + Hinv[5]) / denom;
      if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;

      const tx = Math.min(tS - 1, (u * tS) | 0);
      const ty = Math.min(tS - 1, (v * tS) | 0);
      const ti = (ty * tS + tx) * 4;
      const oi = ((y - minY) * bw + (x - minX)) * 4;

      const light = 0.94 + 0.12 * (1 - u * 0.65) + (isPolished ? 0.05 * Math.sin(u * Math.PI) : 0);
      od[oi] = Math.min(255, (texData[ti] * light) | 0);
      od[oi + 1] = Math.min(255, (texData[ti + 1] * light) | 0);
      od[oi + 2] = Math.min(255, (texData[ti + 2] * light) | 0);
      od[oi + 3] = 255;
    }
  }
  ctx.putImageData(outImg, minX, minY);

  ctx.save();
  ctx.beginPath();
  dstQuad.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.clip();

  const windowSheen = ctx.createLinearGradient(0, 360, W * 0.78, 560);
  windowSheen.addColorStop(0, isPolished ? "rgba(255,252,245,0.24)" : "rgba(255,252,245,0.12)");
  windowSheen.addColorStop(0.48, isPolished ? "rgba(255,252,245,0.10)" : "rgba(255,252,245,0.03)");
  windowSheen.addColorStop(1, "rgba(20,18,16,0.08)");
  ctx.fillStyle = windowSheen;
  ctx.fillRect(0, 330, W, 250);

  if (plate.shadows && plate.shadows.length) {
    ctx.save();
    ctx.filter = "blur(9px)";
    ctx.fillStyle = "rgba(18, 16, 14, 0.34)";
    plate.shadows.forEach(([sx, sy, rx, ry, rot]) => {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }
  ctx.restore();

  if (fgImg) {
    ctx.drawImage(fgImg, 0, 0, W, H);
  }
}

/**
 * Extracts a normalized photographic shadow/sunlight lightmap from the blank matte floor:
 * normalizes average floor brightness to ~0.98 so white Carrara marble stays crisp & bright
 * while preserving 100% of the real window mullion sunbeams, wall AO, and furniture shadows!
 */
function buildNormalizedLightmap(img, plate) {
  const S = 900;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, S, S);

  const imgData = ctx.getImageData(0, 0, S, S);
  const d = imgData.data;

  // Sample average luminance of the unobstructed mid-floor zone
  let sum = 0, cnt = 0;
  const yStart = Math.floor((plate.topY + 0.08) * S);
  const yEnd = Math.floor(0.92 * S);
  for (let y = yStart; y < yEnd; y += 4) {
    for (let x = Math.floor(0.25 * S); x < Math.floor(0.75 * S); x += 4) {
      const i = (y * S + x) * 4;
      sum += d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      cnt++;
    }
  }
  const avg = cnt ? sum / cnt : 195;
  // Gain factor brings neutral floor up to ~248 (pure bright white) while keeping shadows dark & sunbeams glowing
  const gain = 248 / Math.max(120, avg);

  for (let i = 0; i < d.length; i += 4) {
    // Desaturate slightly toward neutral architectural lighting so base marble color stays true
    const l = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    const r = (d[i] * 0.4 + l * 0.6) * gain;
    const g = (d[i + 1] * 0.4 + l * 0.6) * gain;
    const b = (d[i + 2] * 0.4 + l * 0.6) * gain;
    d[i] = Math.min(255, Math.max(0, r));
    d[i + 1] = Math.min(255, Math.max(0, g));
    d[i + 2] = Math.min(255, Math.max(0, b));
  }
  ctx.putImageData(imgData, 0, 0);
  return c;
}

function preloadRoomPlates() {
  const tasks = [];
  Object.values(ROOM_PLATES).forEach((plate) => {
    tasks.push(
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          loadedPlates.set(plate.id, img);
          if (plate.type !== "homography") {
            normalizedLightmaps.set(plate.id, buildNormalizedLightmap(img, plate));
          }
          resolve(plate.id);
        };
        img.onerror = () => resolve(plate.id);
        img.src = plate.src;
      })
    );
    if (plate.fgSrc) {
      tasks.push(
        new Promise((resolve) => {
          const fg = new Image();
          fg.onload = () => {
            loadedFgPlates.set(plate.id, fg);
            resolve(plate.id + "_fg");
          };
          fg.onerror = () => resolve(plate.id + "_fg");
          fg.src = plate.fgSrc;
        })
      );
    }
  });
  return Promise.all(tasks);
}

/**
 * Builds a true-scale top-down architectural floor plan (1200x1200, representing 1 room-width x 1 room-width).
 * Layouts:
 * - 'centerpiece': 1 refined architectural medallion/inlay (~44% of room width) framed by slender brass line + serene large-format slabs.
 * - 'carpet': 2x2 framed marble inlay carpet (~58% of room width) with brass frame + large-format slabs.
 * - 'full': Crisp architectural tile grid (6x6 refined scale) across the entire floor.
 */
function buildArchitecturalFloorPlan(singleTileCanvas, baseStoneId, layoutMode = "centerpiece", bookmatch = false, scaleMul = 1.0) {
  const S = 1200;
  const plan = document.createElement("canvas");
  plan.width = S;
  plan.height = S;
  const ctx = plan.getContext("2d");

  if (layoutMode === "full") {
    const count = Math.max(3, Math.min(9, Math.round(6 / scaleMul)));
    const cell = S / count;
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        ctx.drawImage(singleTileCanvas, c * cell, r * cell, cell, cell);
      }
    }
    return plan;
  }

  // 1. Clean large-format base marble slabs across the whole room (6x6 slabs)
  ctx.fillStyle = window.StoneEngine.getContinuousFill(ctx, baseStoneId || "bianco-carrara", S, bookmatch);
  ctx.fillRect(0, 0, S, S);

  ctx.strokeStyle = "rgba(40, 34, 28, 0.14)";
  ctx.lineWidth = 1.2;
  const slab = S / 6;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * slab, 0); ctx.lineTo(i * slab, S);
    ctx.moveTo(0, i * slab); ctx.lineTo(S, i * slab);
    ctx.stroke();
  }

  // 2. Proportionally restrained architectural inlay centerpiece or 2x2 carpet
  const baseFrac = layoutMode === "carpet" ? 0.56 : 0.44;
  const rugSize = Math.min(S * 0.78, Math.max(S * 0.24, S * baseFrac * scaleMul));
  const rx = (S - rugSize) / 2;
  // Slightly closer to the center-front of the room for balanced architectural composition
  const ry = (S - rugSize) * 0.48;

  const brass = window.StoneEngine.getContinuousFill(ctx, "brushed-brass", S, false);

  // Subtle outer brushed brass inlay perimeter strip
  const borderGap = Math.round(rugSize * 0.032);
  ctx.strokeStyle = brass;
  ctx.lineWidth = Math.max(3, S * 0.0045);
  ctx.strokeRect(rx - borderGap, ry - borderGap, rugSize + borderGap * 2, rugSize + borderGap * 2);

  ctx.strokeStyle = "rgba(25, 20, 15, 0.24)";
  ctx.lineWidth = 1;
  ctx.strokeRect(rx - borderGap - 3, ry - borderGap - 3, rugSize + (borderGap + 3) * 2, rugSize + (borderGap + 3) * 2);

  if (layoutMode === "carpet") {
    const half = rugSize / 2;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        ctx.drawImage(singleTileCanvas, rx + c * half, ry + r * half, half, half);
      }
    }
  } else {
    ctx.drawImage(singleTileCanvas, rx, ry, rugSize, rugSize);
  }

  // Fine inner brass hairline
  ctx.strokeStyle = brass;
  ctx.lineWidth = Math.max(2, S * 0.0028);
  ctx.strokeRect(rx, ry, rugSize, rugSize);

  return plan;
}

/**
 * True 1-point perspective projection preserving exact 1:1 square architectural proportions
 * + normalized photographic sunlight & shadow transfer (no grey muddiness!).
 */
function renderRoomFloorView(canvas, singleTileCanvas, options = {}) {
  const plateId = options.roomId || "loft";
  const plate = ROOM_PLATES[plateId] || ROOM_PLATES.loft;
  if (plate.type === "homography") {
    renderLoftHomographyView(canvas, singleTileCanvas, plate, options);
    return;
  }
  if (canvas.width !== 900 || canvas.height !== 900) {
    canvas.width = 900;
    canvas.height = 900;
  }
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const bgImg = loadedPlates.get(plate.id);
  const lightmap = normalizedLightmaps.get(plate.id);

  ctx.clearRect(0, 0, W, H);
  if (!bgImg) {
    ctx.fillStyle = "#181715";
    ctx.fillRect(0, 0, W, H);
    return;
  }

  // 1. Draw real architectural photograph
  ctx.drawImage(bgImg, 0, 0, W, H);

  // 2. Build true-scale top-down architectural floor plan
  const floorPlan = buildArchitecturalFloorPlan(
    singleTileCanvas,
    options.baseStone || "bianco-carrara",
    options.layoutMode || "centerpiece",
    options.bookmatch || false,
    options.roomScale || 1.0
  );

  // 3. Physically accurate 1-point perspective projection (zero horizontal stretch!)
  const warpCanvas = document.createElement("canvas");
  warpCanvas.width = W;
  warpCanvas.height = H;
  const wctx = warpCanvas.getContext("2d");

  const vpY = plate.vpY * H;
  const topY = plate.topY * H;
  const topSpan = (plate.topRightX - plate.topLeftX) * W;
  const centerX = ((plate.topLeftX + plate.topRightX) / 2) * W;
  const dTop = topY - vpY;
  const depthFactor = plate.depthFactor || 1.45;

  const slices = Math.ceil(H - topY);
  for (let i = 0; i < slices; i++) {
    const y = topY + i;
    const d = y - vpY;
    if (d <= 1) continue;

    // Exact 3D world distance from back wall measured in room-widths:
    // zNorm = 1 at back wall, decreases toward camera -> worldV increases linearly with real physical meters!
    const zNorm = dTop / d;
    const worldV = depthFactor * (1 - zNorm);

    // Tile seamlessly if room depth exceeds 1 room-width in the near foreground
    let vFrac = worldV % 1;
    if (vFrac < 0) vFrac += 1;
    // For framed centerpiece/carpet, extend outer base marble slabs naturally beyond [0..1] (no stretched single row!)
    let srcY;
    if (options.layoutMode !== "full" && (worldV < 0 || worldV >= 1)) {
      // Sample cleanly from the outer pure-slab band (top 16% of floorPlan) in repeating strips
      const bandH = Math.floor(floorPlan.height * 0.16);
      srcY = Math.floor(((worldV * floorPlan.height) % bandH + bandH) % bandH);
    } else {
      srcY = Math.min(floorPlan.height - 2, Math.max(0, vFrac * (floorPlan.height - 2)));
    }

    const spanW = topSpan * (d / dTop);
    const drawX = centerX - spanW / 2;

    // If spanW < W at the far sides near foreground, tile horizontally seamlessly
    if (options.layoutMode === "full") {
      wctx.drawImage(floorPlan, 0, srcY, floorPlan.width, 2, drawX - spanW, y, spanW, 1.5);
      wctx.drawImage(floorPlan, 0, srcY, floorPlan.width, 2, drawX, y, spanW, 1.5);
      wctx.drawImage(floorPlan, 0, srcY, floorPlan.width, 2, drawX + spanW, y, spanW, 1.5);
    } else {
      wctx.drawImage(floorPlan, 0, srcY, floorPlan.width, 2, drawX, y, spanW, 1.5);
    }
  }

  // 4. Composite inside calibrated floor polygon
  ctx.save();
  ctx.beginPath();
  plate.polygon.forEach(([px, py], idx) => {
    if (idx === 0) ctx.moveTo(px * W, py * H);
    else ctx.lineTo(px * W, py * H);
  });
  ctx.closePath();
  ctx.clip();

  ctx.drawImage(warpCanvas, 0, 0);

  // 5. Normalized Photographic Lighting Transfer (crisp true marble colors + authentic room shadows & sunbeams!)
  if (lightmap) {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.85;
    ctx.drawImage(lightmap, 0, 0, W, H);
    ctx.restore();
  }

  // Subtle sunlit specular bloom
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = options.finish === "polished" ? 0.22 : 0.10;
  ctx.drawImage(bgImg, 0, 0, W, H);
  ctx.restore();

  if (options.finish === "polished") {
    const refl = ctx.createLinearGradient(0, topY, 0, H);
    refl.addColorStop(0, "rgba(255, 252, 246, 0.14)");
    refl.addColorStop(0.45, "rgba(255, 252, 246, 0.03)");
    refl.addColorStop(1, "rgba(0, 0, 0, 0.04)");
    ctx.fillStyle = refl;
    ctx.fillRect(0, topY, W, H - topY);
  }

  ctx.restore();
}

window.PatternEngine = {
  CREATE_ELEMENTS,
  ARCHITECTURES,
  fitArchitecturalArc,
  renderBlankComposer,
  hitTestBlankElement,
  renderSculptedPattern,
  hitTestRegion,
  preloadRoomPlates,
  renderRoomFloorView,
  generatePbrMaps,
};
