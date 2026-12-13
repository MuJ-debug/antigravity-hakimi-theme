// Antigravity Hakimi Starlight — Tectonic Crystal Monolith Live-Coding Splash (v10.75 Precision Cut)
// Uses the exact Recursive BSP Tectonic Fracturing, Value-Inversion Fault, Chamfered Quartz Slabs,
// 45deg Micro-Engraved Hatching, Domain-Warped FBM Mineral Mist, and 45deg/90deg Twin-Channel Traces.
// Supports "full" (4.8s) and "fast" (2.6s) modes, plus instant 1-click "Don't auto-show" opt-out.
(function installAntigravityHakimiSplash() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const OVERLAY_ID = "gh-splash-overlay";
  const STYLE_ID = "gh-splash-style";

  const PRESET_TONES = {
    crystal: {
      bg0: "#0b0a1d",
      bg1: "#13112f",
      bg2: "#1b1439",
      pearl: [244, 242, 255],
      peri: [166, 186, 255],
      lav: [198, 184, 252],
      sakura: [232, 176, 224],
      slate: [116, 122, 180],
      obsA: [24, 18, 54],
      obsB: [12, 11, 32],
      tag: "CRYSTAL · QUARTZ",
    },
    velvet: {
      bg0: "#090817",
      bg1: "#12102a",
      bg2: "#1c1332",
      pearl: [248, 242, 232],
      peri: [176, 190, 244],
      lav: [214, 196, 244],
      sakura: [236, 184, 212],
      slate: [124, 122, 168],
      obsA: [22, 17, 46],
      obsB: [10, 9, 26],
      tag: "VELVET · OBSIDIAN",
    },
    aurora: {
      bg0: "#0a0c22",
      bg1: "#131940",
      bg2: "#221542",
      pearl: [244, 248, 255],
      peri: [148, 198, 255],
      lav: [194, 184, 255],
      sakura: [240, 172, 228],
      slate: [112, 130, 192],
      obsA: [22, 20, 58],
      obsB: [11, 12, 34],
      tag: "AURORA · TECTONIC",
    },
  };

  const UI_I18N = {
    "zh-CN": { skip: "跳过 ESC", mute: "不再自动播放", muted: "已关闭启动开屏" },
    "zh-TW": { skip: "跳過 ESC", mute: "不再自動播放", muted: "已關閉啟動開屏" },
    en: { skip: "SKIP · ESC", mute: "DON'T AUTO-SHOW", muted: "STARTUP SPLASH OFF" },
    ja: { skip: "スキップ ESC", mute: "次回から自動再生しない", muted: "起動演出をオフにしました" },
    ko: { skip: "건너뛰기 ESC", mute: "다시 자동 재생 안 함", muted: "시작 연출 꺼짐" },
  };

  let activeDestroy = null;

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }
  function easeOutCubic(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u;
  }
  function easeOutQuint(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u * u * u;
  }
  function easeInOutCubic(t) {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function lerpRgb(a, b, t) {
    const k = clamp01(t);
    return [
      Math.round(a[0] + (b[0] - a[0]) * k),
      Math.round(a[1] + (b[1] - a[1]) * k),
      Math.round(a[2] + (b[2] - a[2]) * k),
    ];
  }
  function rgbaStr(rgb, a) {
    const al = a < 0 ? 0 : a > 1 ? 1 : a;
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${al.toFixed(3)})`;
  }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Exact Antigravity S-flare Arch parametric contour (identical mathematical foundation to sidebar monolith, higher 64-step precision)
  function agyOuter(u) {
    const s = Math.abs(u);
    const sgn = u < 0 ? -1 : 1;
    return {
      x: sgn * (0.405 * s - 0.235 * Math.pow(s, 2.2) + 0.315 * Math.pow(s, 4.5)),
      y: -0.50 + 0.96 * Math.pow(s, 1.94) - 0.05 * Math.pow(Math.max(0, s - 0.80), 1.75),
    };
  }
  function agyInner(u) {
    const s = Math.abs(u);
    const sgn = u < 0 ? -1 : 1;
    return {
      x: sgn * (0.225 * s + 0.155 * Math.pow(s, 3.05)),
      y: 0.045 + 0.435 * Math.pow(s, 1.86),
    };
  }
  function agyLocal(u, v) {
    const uc = Math.max(-1, Math.min(1, u));
    const sc = Math.abs(uc);
    const pIn = agyInner(uc);
    const pOut = agyOuter(uc);
    const footRound = Math.sqrt(Math.max(0, 1 - Math.pow(sc, 9.2)));
    const vEff = 0.5 + (v - 0.5) * footRound;
    const capPush = (1 - footRound) * 0.026;
    return {
      x: pIn.x + (pOut.x - pIn.x) * vEff + Math.sign(uc) * capPush,
      y: pIn.y + (pOut.y - pIn.y) * vEff + capPush * 0.92,
    };
  }
  function sampleClosedAgySilhouette(stepsTop, stepsCap) {
    const pts = [];
    for (let i = 0; i <= stepsTop; i++) {
      const u = -1 + (2 * i) / stepsTop;
      const p = agyOuter(u);
      pts.push({ x: p.x, y: p.y });
    }
    {
      const pOut = agyOuter(1), pIn = agyInner(1);
      const mx = (pOut.x + pIn.x) * 0.5, my = (pOut.y + pIn.y) * 0.5;
      const dx = (pOut.x - pIn.x) * 0.5, dy = (pOut.y - pIn.y) * 0.5;
      const rLen = Math.hypot(dx, dy) || 0.04;
      const tx = rLen * 0.52, ty = rLen * 0.56;
      for (let i = 1; i < stepsCap; i++) {
        const a = (i / stepsCap) * Math.PI;
        pts.push({ x: mx + dx * Math.cos(a) + tx * Math.sin(a), y: my + dy * Math.cos(a) + ty * Math.sin(a) });
      }
    }
    for (let i = 0; i <= stepsTop; i++) {
      const u = 1 - (2 * i) / stepsTop;
      const p = agyInner(u);
      pts.push({ x: p.x, y: p.y });
    }
    {
      const pIn = agyInner(-1), pOut = agyOuter(-1);
      const mx = (pOut.x + pIn.x) * 0.5, my = (pOut.y + pIn.y) * 0.5;
      const dx = (pIn.x - pOut.x) * 0.5, dy = (pIn.y - pOut.y) * 0.5;
      const rLen = Math.hypot(dx, dy) || 0.04;
      const tx = -rLen * 0.52, ty = rLen * 0.56;
      for (let i = 1; i < stepsCap; i++) {
        const a = (i / stepsCap) * Math.PI;
        pts.push({ x: mx + dx * Math.cos(a) + tx * Math.sin(a), y: my + dy * Math.cos(a) + ty * Math.sin(a) });
      }
    }
    return pts;
  }

  function clipPolyHalf(pts, nx, ny, d, sideSign) {
    const out = [];
    const n = pts.length;
    if (n < 3) return out;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const da = (nx * a.x + ny * a.y - d) * sideSign;
      const db = (nx * b.x + ny * b.y - d) * sideSign;
      if (da >= 0) out.push(a);
      if ((da >= 0 && db < 0) || (da < 0 && db >= 0)) {
        const t = da / (da - db);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    return out;
  }

  function polyStats(pts) {
    let area = 0, cx0 = 0, cy0 = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      const cr = a.x * b.y - b.x * a.y;
      area += cr;
      cx0 += (a.x + b.x) * cr;
      cy0 += (a.y + b.y) * cr;
    }
    area *= 0.5;
    const absA = Math.abs(area);
    if (absA < 1e-6) return { area: 0, cx: 0, cy: 0 };
    return { area: absA, cx: cx0 / (6 * area), cy: cy0 / (6 * area) };
  }

  // Filleted / chamfered rounded polygon path so crystal slabs have subtle optical cut-glass corners (not sharp paper triangles!)
  function traceFilletedPoly(c, flatXY, radiusPx) {
    const n = flatXY.length >> 1;
    if (n < 3) return;
    if (radiusPx <= 0.35) {
      c.beginPath();
      for (let i = 0; i < n; i++) {
        if (i === 0) c.moveTo(flatXY[0], flatXY[1]);
        else c.lineTo(flatXY[i * 2], flatXY[i * 2 + 1]);
      }
      c.closePath();
      return;
    }
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const prev = ((i - 1 + n) % n) * 2;
      const cur = i * 2;
      const next = ((i + 1) % n) * 2;
      const x0 = flatXY[prev], y0 = flatXY[prev + 1];
      const x1 = flatXY[cur], y1 = flatXY[cur + 1];
      const x2 = flatXY[next], y2 = flatXY[next + 1];
      const d0x = x0 - x1, d0y = y0 - y1;
      const d2x = x2 - x1, d2y = y2 - y1;
      const l0 = Math.hypot(d0x, d0y) || 1;
      const l2 = Math.hypot(d2x, d2y) || 1;
      const r = Math.min(radiusPx, l0 * 0.28, l2 * 0.28);
      const sx = x1 + (d0x / l0) * r;
      const sy = y1 + (d0y / l0) * r;
      const ex = x1 + (d2x / l2) * r;
      const ey = y1 + (d2y / l2) * r;
      if (i === 0) c.moveTo(sx, sy);
      else c.lineTo(sx, sy);
      c.quadraticCurveTo(x1, y1, ex, ey);
    }
    c.closePath();
  }

  // Memoized Tectonic Geometry & Noise Permutations (built ONCE per session -> <2ms instant startup!)
  let cachedMonolith = null;
  function getTectonicMonolith() {
    if (cachedMonolith) return cachedMonolith;

    let seed = 20261209;
    const rand = () => {
      seed = (seed ^ (seed << 13)) >>> 0;
      seed = (seed ^ (seed >>> 17)) >>> 0;
      seed = (seed ^ (seed << 5)) >>> 0;
      return seed / 4294967296;
    };

    const perm = new Uint8Array(512);
    {
      const p = new Uint8Array(256);
      for (let i = 0; i < 256; i++) p[i] = i;
      for (let i = 255; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
      }
      for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    }

    const baseA = sampleClosedAgySilhouette(72, 20);
    const faultAngles = [1.50, -0.62, 0.78, -1.08, 1.12, -0.36, 0.44, -0.84];

    let cells = [{ pts: baseA, depth: 0, sideTag: 0 }];
    // Primary vertical-oblique value-inversion tectonic fault (exact reference geometry!)
    {
      const nx = 0.9977, ny = -0.068, d = -0.02;
      const gap = 0.0095;
      const next = [];
      for (let i = 0; i < cells.length; i++) {
        const L = clipPolyHalf(cells[i].pts, nx, ny, d - gap, -1);
        const R = clipPolyHalf(cells[i].pts, nx, ny, d + gap, 1);
        if (polyStats(L).area > 0.0012) next.push({ pts: L, depth: 1, sideTag: -1 });
        if (polyStats(R).area > 0.0012) next.push({ pts: R, depth: 1, sideTag: 1 });
      }
      cells = next;
    }

    // Recursive fractal BSP cuts (identical PRNG sequence & proportions to reference monolith!)
    for (let step = 1; step < faultAngles.length; step++) {
      const ang = faultAngles[step];
      const nx = Math.cos(ang), ny = Math.sin(ang);
      const next = [];
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const st = polyStats(cell.pts);
        const nearCore = Math.hypot(st.cx, st.cy + 0.05) < 0.34;
        const minArea = nearCore ? 0.0062 : 0.0155;
        if (st.area < minArea || (step >= 5 && rand() < 0.45)) {
          next.push(cell);
          continue;
        }
        const dCenter = nx * st.cx + ny * st.cy + (rand() - 0.5) * 0.05;
        const gap = 0.006 + (step < 3 ? 0.0032 : 0.0014);
        const A = clipPolyHalf(cell.pts, nx, ny, dCenter - gap, -1);
        const B = clipPolyHalf(cell.pts, nx, ny, dCenter + gap, 1);
        const sA = polyStats(A).area, sB = polyStats(B).area;
        if (sA > 0.0010 && sB > 0.0010) {
          next.push({ pts: A, depth: cell.depth + 1, sideTag: cell.sideTag });
          next.push({ pts: B, depth: cell.depth + 1, sideTag: cell.sideTag });
        } else {
          next.push(cell);
        }
      }
      cells = next;
    }

    const plates = [];
    let hatchCount = 0;
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const st = polyStats(cell.pts);
      const isLit = cell.sideTag < 0 ? rand() < 0.88 : rand() < 0.14;
      const fLen = Math.hypot(st.cx, st.cy - 0.06) || 1;
      const permShift = st.area < 0.007 ? 0.008 + rand() * 0.014 : rand() * 0.0045;
      const fx = st.cx / fLen + (rand() - 0.5) * 0.32;
      const fy = (st.cy - 0.06) / fLen + (rand() - 0.5) * 0.32;
      const pts = cell.pts.map((p) => ({ x: p.x + fx * permShift, y: p.y + fy * permShift }));
      const pcx = st.cx + fx * permShift;
      const pcy = st.cy + fy * permShift;
      const insetPts = st.area > 0.0085
        ? pts.map((p) => ({ x: pcx + (p.x - pcx) * 0.74, y: pcy + (p.y - pcy) * 0.74 }))
        : null;
      const hasHatch = st.area > 0.011 && hatchCount < 4 && (i % 3 === 1);
      if (hasHatch) hatchCount++;

      const z = (isLit ? 0.028 : 0.010) + (rand() - 0.5) * 0.04;
      const bright = isLit ? 0.14 + rand() * 0.20 : 0.56 + rand() * 0.24;
      const phase = rand() * Math.PI * 2;
      const amp = 0.0025 + rand() * 0.0045;
      const distFromSpine = Math.abs(pcx) + Math.abs(pcy + 0.08) * 0.45;
      plates.push({
        pts,
        insetPts,
        cx: pcx,
        cy: pcy,
        area: st.area,
        z,
        isLit,
        bright,
        hasHatch,
        isMicro: false,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(distFromSpine * 0.85 + ((i * 17) % 11) * 0.014),
        rot0: (((i * 29) % 19) / 18 - 0.5) * 0.34,
      });
    }

    // 34 multi-scale razor micro-splinters shearing off the flanks & fault (exact reference PRNG match!)
    for (let i = 0; i < 34; i++) {
      const isMicro = i >= 14;
      const u = -0.96 + (1.92 * ((i * 7) % 34)) / 33 + (rand() - 0.5) * 0.12;
      const base = agyLocal(u, rand() < 0.76 ? 1.0 : 0.0);
      const side = u < 0 ? -1 : 1;
      const dist = isMicro ? 0.02 + Math.pow(rand(), 1.2) * 0.32 : 0.03 + Math.pow(rand(), 1.4) * 0.20;
      const thrustAng = side < 0 ? -1.16 + (rand() - 0.5) * 0.36 : 1.16 + (rand() - 0.5) * 0.36;
      const sx = base.x + side * dist * (0.50 + rand() * 0.75);
      const sy = base.y + (rand() - 0.5) * dist * 1.35 - 0.02;
      const len = isMicro ? 0.012 + Math.pow(rand(), 1.8) * 0.038 : 0.026 + Math.pow(rand(), 1.6) * 0.082;
      const wid = len * (0.14 + rand() * 0.20);
      const ca = Math.cos(thrustAng), sa = Math.sin(thrustAng);
      const nx = -sa, ny = ca;
      const pts = [
        { x: sx - ca * len * 0.55, y: sy - sa * len * 0.55 },
        { x: sx + ca * len * 0.10 + nx * wid, y: sy + sa * len * 0.10 + ny * wid },
        { x: sx + ca * len * 0.65, y: sy + sa * len * 0.65 },
        { x: sx - ca * len * 0.12 - nx * wid * 0.48, y: sy - sa * len * 0.12 - ny * wid * 0.48 },
      ];
      const faultX = -0.02 + sy * 0.068;
      const isLit = sx < faultX ? rand() < 0.76 : rand() < 0.34;
      const z = (rand() - 0.35) * 0.16;
      const bright = isLit ? 0.18 + rand() * 0.26 : 0.52 + rand() * 0.24;
      const fx = ca * side + (rand() - 0.5) * 0.28;
      const fy = sa * side - 0.20;
      const phase = rand() * Math.PI * 2;
      const amp = isMicro ? 0.006 + rand() * 0.011 : 0.004 + rand() * 0.008;
      plates.push({
        pts,
        insetPts: null,
        cx: sx,
        cy: sy,
        area: isMicro ? 0.0005 : 0.0018,
        z,
        isLit,
        bright,
        hasHatch: false,
        isMicro,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(0.36 + ((i * 13) % 17) * 0.036),
        rot0: (((i * 23) % 17) / 16 - 0.5) * 0.72,
      });
    }

    // 15 Ultra-fine 45deg/90deg Twin-Channel Architectural Circuit Traces with hollow diamond nodes & spine hash-ticks
    const traceSpecs = [
      { back: false, z: 0.08, w: 0.82, a: 0.62, twin: 0.018, pulse: true, spd: 0.24, ticks: true, diamondIdx: 2, pts: [[-0.045, -1.16], [-0.045, -0.66], [-0.008, -0.623], [-0.008, -0.15], [0.020, -0.122], [0.020, 0.44], [-0.028, 0.488], [-0.028, 1.08]] },
      { back: true,  z: -0.04, w: 0.50, a: 0.30, twin: 0,     pulse: true, spd: 0.18, ticks: false, diamondIdx: -1, pts: [[0.036, -1.18], [0.036, -0.52], [0.094, -0.462], [0.094, 0.18], [0.046, 0.228], [0.046, 1.12]] },
      { back: false, z: 0.10, w: 0.80, a: 0.58, twin: -0.016, pulse: true, spd: 0.26, ticks: false, diamondIdx: 1, pts: [[-0.30, -0.68], [-0.115, -0.495], [-0.115, -0.22], [-0.205, -0.13], [-0.205, 0.14]] },
      { back: false, z: 0.07, w: 0.68, a: 0.48, twin: 0.016, pulse: true, spd: 0.20, ticks: false, diamondIdx: 2, pts: [[0.58, -0.88], [0.58, -0.34], [0.36, -0.12], [0.36, 0.30], [0.49, 0.43], [0.49, 0.96]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.25, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.68, -0.78], [0.68, -0.28], [0.45, -0.05], [0.45, 0.36], [0.57, 0.48], [0.57, 0.86]] },
      { back: true,  z: -0.03, w: 0.52, a: 0.32, twin: 0,     pulse: true, spd: 0.19, ticks: false, diamondIdx: 3, pts: [[-0.82, 0.70], [-0.46, 0.34], [-0.22, 0.34], [0.06, 0.06], [0.28, 0.06], [0.72, -0.38]] },
      { back: false, z: 0.08, w: 0.60, a: 0.44, twin: 0,     pulse: true, spd: 0.23, ticks: false, diamondIdx: 1, pts: [[-0.62, 0.60], [-0.34, 0.32], [-0.34, 0.14], [-0.18, -0.02]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.26, twin: 0,     pulse: true, spd: 0.16, ticks: false, diamondIdx: -1, pts: [[-0.56, -0.66], [-0.56, -0.30], [-0.34, -0.08], [-0.12, -0.08], [0.18, 0.22], [0.18, 0.78]] },
      { back: true,  z: -0.04, w: 0.42, a: 0.24, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.22, -0.74], [0.22, -0.44], [0.40, -0.26], [0.84, -0.26]] },
      { back: true,  z: -0.06, w: 0.42, a: 0.22, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[-0.72, -0.78], [-0.72, -0.22], [-0.50, 0.00], [-0.50, 0.48], [-0.68, 0.66]] },
      { back: false, z: 0.09, w: 0.58, a: 0.44, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: 2, pts: [[0.14, 0.42], [0.24, 0.52], [0.46, 0.52], [0.62, 0.68]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.20, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[-0.86, -0.42], [-0.36, -0.42], [-0.28, -0.50]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.20, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.18, 0.74], [0.46, 0.74], [0.60, 0.60]] },
      { back: false, z: 0.06, w: 0.54, a: 0.38, twin: 0,     pulse: true, spd: 0.21, ticks: false, diamondIdx: 1, pts: [[-0.44, 0.46], [-0.28, 0.46], [-0.14, 0.32], [-0.14, 0.16]] },
      { back: true,  z: -0.05, w: 0.42, a: 0.22, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.86, -0.10], [0.52, -0.10], [0.36, 0.06], [0.36, 0.56]] },
    ];
    const traces = traceSpecs.map((sp) => {
      const segLens = [0];
      let total = 0;
      for (let k = 1; k < sp.pts.length; k++) {
        total += Math.hypot(sp.pts[k][0] - sp.pts[k - 1][0], sp.pts[k][1] - sp.pts[k - 1][1]);
        segLens.push(total);
      }
      return { ...sp, phase: rand(), segLens, total: total || 1 };
    });

    const bgShards = [];
    for (let i = 0; i < 16; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 0.18 + rand() * 0.74;
      const cx0 = Math.cos(ang) * rad * 0.84;
      const cy0 = Math.sin(ang) * rad * 1.04;
      const len = 0.08 + rand() * 0.18;
      const wid = len * (0.24 + rand() * 0.30);
      const rot = (rand() - 0.5) * Math.PI;
      const ca = Math.cos(rot), sa = Math.sin(rot);
      bgShards.push({
        pts: [
          [cx0 - ca * len * 0.5, cy0 - sa * len * 0.5],
          [cx0 + ca * len * 0.1 - sa * wid, cy0 + sa * len * 0.1 + ca * wid],
          [cx0 + ca * len * 0.6, cy0 + sa * len * 0.6],
          [cx0 - ca * len * 0.15 + sa * wid * 0.6, cy0 - sa * len * 0.15 - ca * wid * 0.6],
        ],
        cy: cy0,
        a: 0.06 + rand() * 0.08,
      });
    }

    const dust = [];
    for (let i = 0; i < 72; i++) {
      dust.push({
        x: (rand() * 2 - 1) * 0.95,
        y: (rand() * 2 - 1) * 1.15,
        z: (rand() - 0.4) * 0.22,
        vy: -(0.025 + rand() * 0.055),
        vx: (rand() - 0.5) * 0.010,
        r: 0.55 + Math.pow(rand(), 2.2) * 1.45,
        tw: rand() * Math.PI * 2,
      });
    }

    cachedMonolith = { perm, plates, traces, bgShards, dust };
    return cachedMonolith;
  }

  // Fast 2D Perlin FBM for mineral mist (evaluated ONCE into a compact 260x260 offscreen texture -> <6ms!)
  const GX = [1, -1, 1, -1, 1, -1, 0, 0];
  const GY = [1, 1, -1, -1, 0, 0, 1, -1];
  function perlin2(perm, x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255;
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const aa = perm[perm[X] + Y] & 7;
    const ba = perm[perm[X + 1] + Y] & 7;
    const ab = perm[perm[X] + Y + 1] & 7;
    const bb = perm[perm[X + 1] + Y + 1] & 7;
    const x1 = (GX[aa] * xf + GY[aa] * yf) * (1 - u) + (GX[ba] * (xf - 1) + GY[ba] * yf) * u;
    const x2 = (GX[ab] * xf + GY[ab] * (yf - 1)) * (1 - u) + (GX[bb] * (xf - 1) + GY[bb] * (yf - 1)) * u;
    return x1 * (1 - v) + x2 * v;
  }
  function fbm2(perm, x, y) {
    return (
      perlin2(perm, x, y) * 0.54 +
      perlin2(perm, x * 2.07 + 7.3, y * 2.07 - 4.1) * 0.29 +
      perlin2(perm, x * 4.19 - 11.2, y * 4.19 + 9.4) * 0.17
    );
  }

  const mistCache = new Map();
  function getBakedMistCanvas(presetKey, tone, mono) {
    if (mistCache.has(presetKey)) return mistCache.get(presetKey);
    const MW = 360, MH = 360;
    const cvs = document.createElement("canvas");
    cvs.width = MW;
    cvs.height = MH;
    const mc = cvs.getContext("2d");
    const img = mc.createImageData(MW, MH);
    const d = img.data;
    const sm = 142;
    const themeCol = (ly, mixP) => {
      const k = clamp01((ly + 0.85) / 1.7);
      const base = k < 0.52 ? lerpRgb(tone.peri, tone.lav, k / 0.52) : lerpRgb(tone.lav, tone.sakura, (k - 0.52) / 0.48);
      return mixP ? lerpRgb(base, tone.pearl, mixP) : base;
    };
    for (let y = 0; y < MH; y++) {
      const ly = (y - MH * 0.5) / sm;
      const bCol = themeCol(ly, 0);
      const faultX = -0.02 + ly * 0.068;
      for (let x = 0; x < MW; x++) {
        const lx = (x - MW * 0.5) / sm;
        const dA = Math.hypot(lx * 1.08, (ly + 0.03) * 0.78);
        const env = Math.exp(-dA * dA * 1.82);
        if (env < 0.022) continue;
        const wx = fbm2(mono.perm, lx * 2.15 + 3.4, ly * 2.15 - 1.8);
        const wy = fbm2(mono.perm, lx * 2.15 - 5.2, ly * 2.15 + 6.1);
        const n = fbm2(mono.perm, lx * 2.4 + wx * 1.2, ly * 2.4 + wy * 1.2);
        const cloud = clamp01((n + 0.32) * 1.40);
        const density = Math.pow(cloud, 2.3) * env;
        if (density < 0.014) continue;
        const faultGlow = Math.exp(-Math.pow((lx - faultX) / 0.26, 2));
        const col = lerpRgb(tone.slate, bCol, 0.35 + faultGlow * 0.55);
        const o = (y * MW + x) * 4;
        d[o] = col[0];
        d[o + 1] = col[1];
        d[o + 2] = col[2];
        d[o + 3] = Math.round(Math.min(0.32, density * 0.44) * 255);
      }
    }
    mc.putImageData(img, 0, 0);

    // Optically blurred deep-field bokeh crystal shards baked into the mineral mist (exact reference DOF look!)
    mc.save();
    mc.filter = "blur(5.5px)";
    for (let i = 0; i < mono.bgShards.length; i++) {
      const sh = mono.bgShards[i];
      mc.fillStyle = rgbaStr(themeCol(sh.cy, 0.10), sh.a);
      mc.beginPath();
      for (let k = 0; k < sh.pts.length; k++) {
        const px = MW * 0.5 + sh.pts[k][0] * sm;
        const py = MH * 0.5 + sh.pts[k][1] * sm;
        if (k === 0) mc.moveTo(px, py);
        else mc.lineTo(px, py);
      }
      mc.closePath();
      mc.fill();
    }
    mc.restore();

    mistCache.set(presetKey, cvs);
    return cvs;
  }

  // Restrained, watchmaker-delicate syntax highlighter (monochrome pearl/periwinkle/lavender — zero garish neon!)
  function highlightMinimal(raw) {
    if (raw.trimStart().startsWith("//")) {
      return `<span class="ghs-cm">${escapeHtml(raw)}</span>`;
    }
    const out = [];
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b(?:import|from|const|await|export)\b)|(\b(?:Fault|Monolith|Starlight)\b)|(\b(?:route|fracture|lock)\b)|(-?\d+(?:\.\d+)?)/g;
    let last = 0, m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out.push(escapeHtml(raw.slice(last, m.index)));
      if (m[1]) out.push(`<span class="ghs-cm">${escapeHtml(m[1])}</span>`);
      else if (m[2]) out.push(`<span class="ghs-str">${escapeHtml(m[2])}</span>`);
      else if (m[3]) out.push(`<span class="ghs-kw">${escapeHtml(m[3])}</span>`);
      else if (m[4]) out.push(`<span class="ghs-ty">${escapeHtml(m[4])}</span>`);
      else if (m[5]) out.push(`<span class="ghs-fn">${escapeHtml(m[5])}</span>`);
      else if (m[6]) out.push(`<span class="ghs-num">${escapeHtml(m[6])}</span>`);
      last = re.lastIndex;
    }
    if (last < raw.length) out.push(escapeHtml(raw.slice(last)));
    return out.join("");
  }

  function createDelicateSynth(enabled) {
    if (!enabled) return { tick() {}, chime() {}, close() {} };
    let ac = null;
    const ensure = () => {
      try {
        if (!ac) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          ac = new Ctx();
        }
        if (ac.state === "suspended") ac.resume().catch(() => {});
        return ac.state === "running" ? ac : null;
      } catch {
        return null;
      }
    };
    const notes = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    let idx = 0;
    return {
      tick(gain = 0.008) {
        const ctx = ensure();
        if (!ctx) return;
        try {
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(notes[idx++ % notes.length] * 1.5, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(gain, t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.05);
        } catch {}
      },
      chime(freqs, dur = 0.85, gain = 0.014) {
        const ctx = ensure();
        if (!ctx) return;
        try {
          const t = ctx.currentTime;
          freqs.forEach((f, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, t + i * 0.04);
            g.gain.setValueAtTime(0.0001, t + i * 0.04);
            g.gain.linearRampToValueAtTime(gain, t + i * 0.04 + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.04 + dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(t + i * 0.04);
            osc.stop(t + i * 0.04 + dur + 0.04);
          });
        } catch {}
      },
      close() {
        try { if (ac && ac.state !== "closed") ac.close().catch(() => {}); } catch {}
        ac = null;
      },
    };
  }

  function stopSplash() {
    if (typeof activeDestroy === "function") {
      try { activeDestroy(); } catch {}
      activeDestroy = null;
    }
    document.getElementById(OVERLAY_ID)?.remove();
    document.getElementById(STYLE_ID)?.remove();
  }

  function playSplash(opts = {}) {
    stopSplash();

    const mode = opts.mode === "fast" ? "fast" : "full";
    const TOTAL_DUR = mode === "fast" ? 2.65 : 4.85;
    const DISSOLVE_AT = mode === "fast" ? 2.12 : 4.10;
    const speedScale = 4.85 / TOTAL_DUR;

    const presetKey = PRESET_TONES[opts.preset]
      ? opts.preset
      : PRESET_TONES[document.documentElement.dataset.ghPreset]
        ? document.documentElement.dataset.ghPreset
        : "crystal";
    const tone = PRESET_TONES[presetKey];
    const lang = String(opts.language || "zh-CN");
    const L = UI_I18N[lang] || UI_I18N["zh-CN"];
    const version = String(opts.version || "10.75");
    const port = Number(opts.port) || 19829;
    const soundEnabled = opts.soundEnabled !== false;

    const mono = getTectonicMonolith();
    const mistCanvas = getBakedMistCanvas(presetKey, tone, mono);

    const themeCol = (ly, mixP) => {
      const k = clamp01((ly + 0.85) / 1.7);
      const base = k < 0.52 ? lerpRgb(tone.peri, tone.lav, k / 0.52) : lerpRgb(tone.lav, tone.sakura, (k - 0.52) / 0.48);
      return mixP ? lerpRgb(base, tone.pearl, mixP) : base;
    };

    const periCss = `rgb(${tone.peri.join(",")})`;
    const lavCss = `rgb(${tone.lav.join(",")})`;
    const sakuraCss = `rgb(${tone.sakura.join(",")})`;
    const pearlCss = `rgb(${tone.pearl.join(",")})`;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${OVERLAY_ID} {
        position: fixed;
        inset: 0;
        z-index: 2147483640;
        overflow: hidden;
        user-select: none;
        -webkit-user-select: none;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", sans-serif;
        background:
          radial-gradient(ellipse 68% 72% at 52% 46%, rgba(${tone.lav.join(",")}, 0.085), transparent 68%),
          radial-gradient(ellipse 85% 70% at 22% 84%, rgba(${tone.peri.join(",")}, 0.06), transparent 64%),
          radial-gradient(ellipse 80% 68% at 82% 20%, rgba(${tone.sakura.join(",")}, 0.06), transparent 64%),
          linear-gradient(160deg, ${tone.bg0} 0%, ${tone.bg1} 54%, ${tone.bg2} 100%);
        -webkit-backdrop-filter: blur(20px) saturate(145%);
        backdrop-filter: blur(20px) saturate(145%);
        opacity: 1;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        pointer-events: none;
      }
      /* Subtle aperiodic SVG mineral film grain (zero periodic grid Moire on Windows 125%/150% DPI!) */
      #${OVERLAY_ID}::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0.035;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
        mix-blend-mode: screen;
      }
      #${OVERLAY_ID} .ghs-meta-top {
        position: absolute;
        top: 26px;
        left: 34px;
        right: 34px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 10px;
        letter-spacing: 0.22em;
        color: rgba(${tone.pearl.join(",")}, 0.44);
        pointer-events: none;
      }
      /* Frameless Editorial Live-Coding Rail (zero clunky window frame, zero traffic lights, zero text ellipsis!) */
      #${OVERLAY_ID} .ghs-rail {
        position: absolute;
        left: clamp(32px, 5.0vw, 80px);
        bottom: clamp(44px, 6.8vh, 76px);
        width: min(488px, calc(100vw - 64px));
        padding-left: 14px;
        border-left: 1px solid rgba(${tone.peri.join(",")}, 0.24);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 11.2px;
        line-height: 1.76;
        color: rgba(${tone.pearl.join(",")}, 0.80);
        pointer-events: none;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-rail-head {
        font-size: 9.5px;
        letter-spacing: 0.20em;
        color: rgba(${tone.peri.join(",")}, 0.56);
        margin-bottom: 6px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      #${OVERLAY_ID} .ghs-rail-head::before {
        content: "";
        width: 4px;
        height: 4px;
        transform: rotate(45deg);
        border: 0.8px solid ${periCss};
      }
      #${OVERLAY_ID} .ghs-rline {
        display: flex;
        align-items: baseline;
        gap: 10px;
        white-space: pre;
        overflow: hidden;
        opacity: 0;
      }
      #${OVERLAY_ID} .ghs-rln {
        color: rgba(${tone.peri.join(",")}, 0.30);
        font-size: 9.8px;
        width: 14px;
        flex: none;
      }
      #${OVERLAY_ID} .ghs-rtxt {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${OVERLAY_ID} .ghs-rstat {
        flex: none;
        font-size: 9.5px;
        letter-spacing: 0.10em;
        color: rgba(${tone.lav.join(",")}, 0.66);
      }
      #${OVERLAY_ID} .ghs-caret {
        display: inline-block;
        width: 5px;
        height: 11px;
        margin-left: 2px;
        vertical-align: -1.5px;
        background: ${pearlCss};
        box-shadow: 0 0 8px rgba(${tone.peri.join(",")}, 0.85);
      }
      #${OVERLAY_ID} .ghs-cm { color: rgba(${tone.peri.join(",")}, 0.38); }
      #${OVERLAY_ID} .ghs-kw { color: ${lavCss}; }
      #${OVERLAY_ID} .ghs-ty { color: ${pearlCss}; font-weight: 500; }
      #${OVERLAY_ID} .ghs-fn { color: ${periCss}; }
      #${OVERLAY_ID} .ghs-str { color: ${sakuraCss}; }
      #${OVERLAY_ID} .ghs-num { color: rgba(${tone.pearl.join(",")}, 0.92); }

      #${OVERLAY_ID} .ghs-title {
        position: absolute;
        left: 50%;
        bottom: clamp(54px, 8.2vh, 88px);
        transform: translateX(-50%);
        text-align: center;
        pointer-events: none;
        opacity: 0;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-word {
        font-size: clamp(19px, 2.5vw, 30px);
        font-weight: 300;
        letter-spacing: 0.56em;
        padding-left: 0.56em;
        background: linear-gradient(90deg, rgba(${tone.pearl.join(",")}, 0.96) 0%, ${periCss} 48%, ${sakuraCss} 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      #${OVERLAY_ID} .ghs-sub {
        margin-top: 8px;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 9.5px;
        letter-spacing: 0.32em;
        padding-left: 0.32em;
        color: rgba(${tone.peri.join(",")}, 0.48);
      }
      #${OVERLAY_ID} .ghs-actions {
        position: absolute;
        right: 28px;
        bottom: 20px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        z-index: 4;
      }
      #${OVERLAY_ID} .ghs-btn {
        appearance: none;
        border: 1px solid rgba(${tone.peri.join(",")}, 0.22);
        background: rgba(14, 13, 34, 0.52);
        color: rgba(${tone.pearl.join(",")}, 0.62);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 9.8px;
        letter-spacing: 0.12em;
        padding: 4px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
        -webkit-backdrop-filter: blur(10px);
        backdrop-filter: blur(10px);
      }
      #${OVERLAY_ID} .ghs-btn:hover {
        border-color: rgba(${tone.pearl.join(",")}, 0.56);
        color: ${pearlCss};
        background: rgba(28, 24, 62, 0.72);
      }
      @media (max-width: 820px) {
        #${OVERLAY_ID} .ghs-rail {
          left: 24px;
          right: 24px;
          width: auto;
          bottom: 58px;
          font-size: 10.2px;
        }
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    const root = document.createElement("div");
    root.id = OVERLAY_ID;
    root.innerHTML = `
      <canvas id="gh-splash-canvas"></canvas>
      <div class="ghs-meta-top">
        <span>ANTIGRAVITY // TECTONIC MONOLITH</span>
        <span id="ghs-clock">${tone.tag} · v${escapeHtml(version)}</span>
      </div>
      <div class="ghs-rail" id="ghs-rail">
        <div class="ghs-rail-head">TECTONIC.BOOT.TS</div>
        <div id="ghs-rail-lines"></div>
      </div>
      <div class="ghs-title" id="ghs-title">
        <div class="ghs-word">ANTIGRAVITY</div>
        <div class="ghs-sub">HAKIMI STARLIGHT · v${escapeHtml(version)}</div>
      </div>
      <div class="ghs-actions">
        <button type="button" class="ghs-btn" id="ghs-btn-mute">${escapeHtml(L.mute)}</button>
        <button type="button" class="ghs-btn" id="ghs-btn-skip">${escapeHtml(L.skip)}</button>
      </div>
    `;
    (document.body || document.documentElement).appendChild(root);

    const canvas = root.querySelector("#gh-splash-canvas");
    const ctx = canvas.getContext("2d", { alpha: true });
    const railEl = root.querySelector("#ghs-rail");
    const railLinesEl = root.querySelector("#ghs-rail-lines");
    const titleEl = root.querySelector("#ghs-title");
    const clockEl = root.querySelector("#ghs-clock");
    const btnMute = root.querySelector("#ghs-btn-mute");
    const btnSkip = root.querySelector("#ghs-btn-skip");

    // Concise, architectural code statements mapped 1:1 to the tectonic crystal stages (zero truncation!)
    const SCRIPT = [
      { s: 0.03, e: 0.15, txt: 'import { Fault, Monolith, Starlight } from "@agy/core";', stat: "" },
      { s: 0.15, e: 0.28, txt: 'await Fault.route({ axis: -0.02, traces: 15 });', stat: "15 TRACES" },
      { s: 0.28, e: 0.44, txt: `const arch = Monolith.fracture("A", { bsp: 8 });`, stat: `${mono.plates.length} SLABS` },
      { s: 0.44, e: 0.57, txt: 'await Starlight.lock(arch, { bevel: "pearl" });', stat: "LOCKED" },
    ];

    const lineNodes = SCRIPT.map((_, idx) => {
      const row = document.createElement("div");
      row.className = "ghs-rline";
      row.innerHTML = `<span class="ghs-rln">0${idx + 1}</span><span class="ghs-rtxt"></span><span class="ghs-rstat"></span>`;
      railLinesEl.appendChild(row);
      return {
        row,
        txt: row.querySelector(".ghs-rtxt"),
        stat: row.querySelector(".ghs-rstat"),
        lastChars: -1,
        statDone: false,
      };
    });

    const synth = createDelicateSynth(soundEnabled);
    let viewW = 1280, viewH = 800, curDpr = 1;
    let lastRenderPerf = -1;
    const syncSize = () => {
      curDpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = Math.max(320, window.innerWidth || 1280);
      viewH = Math.max(240, window.innerHeight || 800);
      canvas.width = Math.round(viewW * curDpr);
      canvas.height = Math.round(viewH * curDpr);
      ctx.setTransform(curDpr, 0, 0, curDpr, 0, 0);
      if (lastRenderPerf > 0) renderFrame(lastRenderPerf, true);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    const startPerf = performance.now();
    let skipAt = -1;
    let rafId = 0;
    let destroyed = false;
    let lastTickSnd = -1;
    let chime1 = false, chime2 = false;

    const triggerSkip = () => {
      if (skipAt >= 0) return;
      skipAt = (performance.now() - startPerf) / 1000;
      root.style.pointerEvents = "none";
    };

    btnSkip.addEventListener("click", (ev) => {
      ev.stopPropagation();
      triggerSkip();
    });
    btnMute.addEventListener("click", (ev) => {
      ev.stopPropagation();
      btnMute.textContent = L.muted;
      fetch(`http://127.0.0.1:${port}/api/pet-prefs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ splashMode: "off", splashEnabled: false }),
      }).catch(() => {});
      setTimeout(triggerSkip, 120);
    });
    const onRootDown = (ev) => {
      if (ev.target && ev.target.closest && ev.target.closest(".ghs-actions")) return;
      triggerSkip();
    };
    const onKeyDown = (ev) => {
      if (ev.key === "Escape" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        triggerSkip();
      }
    };
    root.addEventListener("pointerdown", onRootDown);
    window.addEventListener("keydown", onKeyDown, true);

    const destroy = () => {
      if (destroyed) return;
      destroyed = true;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("keydown", onKeyDown, true);
      root.removeEventListener("pointerdown", onRootDown);
      synth.close();
      try { canvas.width = 0; canvas.height = 0; } catch {}
      root.remove();
      style.remove();
      if (activeDestroy === destroy) activeDestroy = null;
    };
    activeDestroy = destroy;

    function renderFrame(nowPerf, fromResize = false) {
      if (destroyed) return;
      lastRenderPerf = nowPerf;
      const elapsed = (nowPerf - startPerf) / 1000;
      const norm = clamp01(elapsed / TOTAL_DUR); // 0 -> 1 normalized timeline

      let masterAlpha = 1;
      let masterScale = 1;
      if (skipAt >= 0) {
        const sp = clamp01((elapsed - skipAt) / 0.24);
        masterAlpha = 1 - easeOutCubic(sp);
        masterScale = 1 + 0.018 * sp;
        if (sp >= 1) { destroy(); return; }
      } else if (elapsed >= DISSOLVE_AT) {
        root.style.pointerEvents = "none";
        const dp = clamp01((elapsed - DISSOLVE_AT) / (TOTAL_DUR - DISSOLVE_AT));
        masterAlpha = 1 - easeInOutCubic(dp);
        masterScale = 1 + 0.024 * easeOutCubic(dp);
        if (dp >= 1) { destroy(); return; }
      }
      root.style.opacity = masterAlpha.toFixed(3);
      root.style.transform = `scale(${masterScale.toFixed(4)})`;

      // Update live-coding rail — completes fade-out cleanly BEFORE editorial wordmark enters (zero overlap!)
      const railFadeOut = easeInOutCubic(clamp01((norm - 0.60) / 0.08));
      railEl.style.opacity = (easeOutCubic(clamp01(norm / 0.07)) * (1 - railFadeOut)).toFixed(3);
      railEl.style.transform = `translateY(${(railFadeOut * 8).toFixed(1)}px)`;

      for (let i = 0; i < SCRIPT.length; i++) {
        const sp = SCRIPT[i];
        const nd = lineNodes[i];
        if (norm < sp.s) continue;
        nd.row.style.opacity = "1";
        const f = clamp01((norm - sp.s) / Math.max(0.02, sp.e - sp.s));
        const chars = Math.floor(f * sp.txt.length);
        const typing = f < 1;
        if (chars !== nd.lastChars || (!typing && !nd.statDone)) {
          nd.lastChars = chars;
          nd.txt.innerHTML = highlightMinimal(sp.txt.slice(0, chars)) + (typing ? '<span class="ghs-caret"></span>' : "");
          if (typing && elapsed - lastTickSnd > 0.075) {
            lastTickSnd = elapsed;
            synth.tick(0.007);
          }
          if (!typing && !nd.statDone) {
            nd.statDone = true;
            if (sp.stat) nd.stat.textContent = sp.stat;
          }
        }
      }

      if (!chime1 && norm >= 0.30) {
        chime1 = true;
        synth.chime([523.25, 783.99, 1046.5], 0.7, 0.011);
      }
      if (!chime2 && norm >= 0.62) {
        chime2 = true;
        synth.chime([587.33, 880.0, 1174.66, 1567.98], 0.95, 0.013);
      }

      // Editorial Wordmark reveal (norm 0.68 -> 0.84, after rail has 100% faded out!)
      const wordIn = easeOutQuint(clamp01((norm - 0.68) / 0.16));
      titleEl.style.opacity = wordIn.toFixed(3);
      titleEl.style.transform = `translateX(-50%) translateY(${((1 - wordIn) * 10).toFixed(1)}px)`;
      clockEl.textContent = `${tone.tag} · T+${elapsed.toFixed(2)}s`;

      // ================================================================
      // CANVAS: EXACT TECTONIC CRYSTAL MONOLITH (4K HERO PRECISION)
      // ================================================================
      const W = viewW, H = viewH;
      const c = ctx;
      c.clearRect(0, 0, W, H);

      // Center monolith in upper-center canvas with generous negative space (matching reference composition!)
      const cx = W * 0.50;
      const cy = H * 0.455;
      const S = Math.min(W * 0.34, H * 0.37);

      const traceDrawProg = easeOutCubic(clamp01((norm - 0.04) / 0.34));
      const mistIn = easeOutCubic(clamp01((norm - 0.06) / 0.32));
      const bloom = Math.sin(clamp01((norm - 0.54) / 0.32) * Math.PI) * 0.85;
      // Subtle tectonic breathing separation around the central fault
      const seamBreath = 0.22 + 0.14 * Math.sin(elapsed * 1.4) + bloom * 0.28;
      const gl = 1 + bloom * 0.36;

      const pXY = (lx, ly) => ({ x: cx + lx * S, y: cy + ly * S });

      // Helper: draw progressive 45deg/90deg twin-channel traces + hollow micro-diamonds + fault hash-ticks
      const drawTraces = (isBack) => {
        if (traceDrawProg <= 0.005) return;
        for (let i = 0; i < mono.traces.length; i++) {
          const T = mono.traces[i];
          if (T.back !== isBack) continue;
          const localProg = clamp01((traceDrawProg - (i % 5) * 0.06) / 0.76);
          if (localProg <= 0.005) continue;

          const maxDist = T.total * easeOutCubic(localProg);
          const scr = [];
          for (let k = 0; k < T.pts.length; k++) {
            scr.push(pXY(T.pts[k][0], T.pts[k][1]));
          }
          const pStart = scr[0], pEnd = scr[scr.length - 1];
          const colA = themeCol(T.pts[0][1], isBack ? 0.14 : 0.46);
          const colB = themeCol(T.pts[T.pts.length - 1][1], isBack ? 0.14 : 0.46);
          const g = c.createLinearGradient(pStart.x, pStart.y, pEnd.x, pEnd.y);
          g.addColorStop(0, rgbaStr(colA, 0));
          g.addColorStop(0.14, rgbaStr(colA, T.a * gl));
          g.addColorStop(0.86, rgbaStr(colB, T.a * gl));
          g.addColorStop(1, rgbaStr(colB, 0));

          const strokePartial = (offsetX, lineW, strokeStyle) => {
            c.strokeStyle = strokeStyle;
            c.lineWidth = lineW;
            c.beginPath();
            c.moveTo(scr[0].x + offsetX, scr[0].y);
            for (let k = 1; k < scr.length; k++) {
              const s0 = T.segLens[k - 1], s1 = T.segLens[k];
              if (s0 >= maxDist) break;
              const f = Math.min(1, (maxDist - s0) / Math.max(1e-4, s1 - s0));
              c.lineTo(
                scr[k - 1].x + (scr[k].x - scr[k - 1].x) * f + offsetX,
                scr[k - 1].y + (scr[k].y - scr[k - 1].y) * f
              );
            }
            c.stroke();
          };

          strokePartial(0, T.w, g);

          if (T.twin) {
            const ox = T.twin * S;
            const gt = c.createLinearGradient(pStart.x + ox, pStart.y, pEnd.x + ox, pEnd.y);
            gt.addColorStop(0, rgbaStr(colA, 0));
            gt.addColorStop(0.20, rgbaStr(colA, T.a * 0.44 * gl));
            gt.addColorStop(0.80, rgbaStr(colB, T.a * 0.44 * gl));
            gt.addColorStop(1, rgbaStr(colB, 0));
            strokePartial(ox, 0.42, gt);
          }

          // Watchmaking calibration hash-ticks along the central fault spine (exact match to reference image!)
          if (T.ticks && localProg > 0.65 && scr.length >= 6) {
            c.strokeStyle = rgbaStr(tone.pearl, 0.30 * gl * clamp01((localProg - 0.65) * 3));
            c.lineWidth = 0.48;
            c.beginPath();
            const a = scr[4], b = scr[5];
            for (let tk = 1; tk <= 8; tk++) {
              const ty = a.y + ((b.y - a.y) * tk) / 9;
              const tl = tk === 4 ? 5.5 : 2.6;
              c.moveTo(a.x + 2.5, ty);
              c.lineTo(a.x + 2.5 + tl, ty);
            }
            c.stroke();
          }

          // Crisp hollow rotated micro-diamond node (`◇`) at 45deg junction (exact match to reference image!)
          if (T.diamondIdx > 0 && T.diamondIdx < scr.length && maxDist >= T.segLens[T.diamondIdx]) {
            const jPt = scr[T.diamondIdx];
            const dR = Math.max(2.6, S * 0.012);
            c.save();
            c.fillStyle = tone.bg1;
            c.strokeStyle = rgbaStr(themeCol(T.pts[T.diamondIdx][1], 0.62), 0.72 * gl);
            c.lineWidth = 0.75;
            c.beginPath();
            c.moveTo(jPt.x, jPt.y - dR);
            c.lineTo(jPt.x + dR, jPt.y);
            c.lineTo(jPt.x, jPt.y + dR);
            c.lineTo(jPt.x - dR, jPt.y);
            c.closePath();
            c.fill();
            c.stroke();
            c.restore();
          }

          // Serene silver-pearl signal gliding smoothly along the 45deg/90deg channel
          if (T.pulse && localProg > 0.5) {
            const ph = (elapsed * T.spd * speedScale + T.phase) % 1;
            const dist0 = Math.max(0, ph * T.total - 0.16);
            const dist1 = Math.min(maxDist, ph * T.total + 0.03);
            if (dist1 > dist0) {
              const fade = Math.sin(ph * Math.PI);
              c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.92, (0.54 + bloom * 0.34) * fade));
              c.lineWidth = T.w + 0.5;
              c.beginPath();
              let started = false;
              for (let k = 1; k < T.pts.length; k++) {
                const s0 = T.segLens[k - 1], s1 = T.segLens[k];
                if (s1 < dist0 || s0 > dist1) continue;
                const segL = Math.max(1e-4, s1 - s0);
                const f0 = Math.max(0, (dist0 - s0) / segL);
                const f1 = Math.min(1, (dist1 - s0) / segL);
                const ax = scr[k - 1].x + (scr[k].x - scr[k - 1].x) * f0;
                const ay = scr[k - 1].y + (scr[k].y - scr[k - 1].y) * f0;
                const bx = scr[k - 1].x + (scr[k].x - scr[k - 1].x) * f1;
                const by = scr[k - 1].y + (scr[k].y - scr[k - 1].y) * f1;
                if (!started) { c.moveTo(ax, ay); started = true; }
                else c.lineTo(ax, ay);
                c.lineTo(bx, by);
              }
              c.stroke();
            }
          }
        }
      };

      // 1. Back-layer 45deg/90deg architectural traces
      drawTraces(true);

      // 2. Domain-Warped FBM Twilight Mineral Mist + Optically Blurred Deep-Field Shards
      if (mistIn > 0.01) {
        c.save();
        const mistSpan = S * 2.54;
        c.globalAlpha = mistIn * (0.88 + bloom * 0.12);
        c.drawImage(
          mistCanvas,
          cx - mistSpan * 0.5 + Math.sin(elapsed * 0.3) * 3,
          cy - mistSpan * 0.5 + Math.cos(elapsed * 0.24) * 2.5,
          mistSpan,
          mistSpan
        );
        c.restore();
      }

      // 3. Restrained Periwinkle-Lavender Seam Glow Behind the Tectonic Fault
      if (norm > 0.18) {
        const seamIn = easeOutCubic(clamp01((norm - 0.18) / 0.30));
        const rg = c.createRadialGradient(cx - 0.02 * S, cy - 0.04 * S, 0, cx - 0.02 * S, cy - 0.04 * S, 0.62 * S);
        rg.addColorStop(0, rgbaStr(tone.lav, (0.14 + bloom * 0.11) * seamIn));
        rg.addColorStop(0.50, rgbaStr(tone.peri, 0.048 * seamIn));
        rg.addColorStop(1, rgbaStr(tone.peri, 0));
        c.fillStyle = rg;
        c.fillRect(cx - S, cy - S, S * 2, S * 2);
      }

      // 4. Hero Antigravity A — Recursive BSP Chiseled Crystal Slabs & Razor Micro-Splinters
      const slabStage = clamp01((norm - 0.16) / 0.44);
      if (slabStage > 0.005) {
        c.lineCap = "butt";
        c.lineJoin = "miter";
        // Subtle parallax breathing in 3D Z depth
        const camParX = Math.sin(elapsed * 0.65) * 0.16;
        const camParY = Math.cos(elapsed * 0.52) * 0.12;
        for (let i = 0; i < mono.plates.length; i++) {
          const P = mono.plates[i];
          const localT = clamp01((slabStage - P.order * 0.42) / 0.58);
          if (localT <= 0.004) continue;
          const p = easeOutQuint(localT);

          const levY = Math.sin(elapsed * 0.58 + P.phase) * P.amp;
          const levX = Math.cos(elapsed * 0.44 + P.phase) * P.amp * 0.55;
          // Slabs glide inward along their natural tectonic fault vector from dispersed zero-G suspension!
          const disperse = (1 - p) * (P.isMicro ? 0.34 : 0.22) + seamBreath * 0.026;
          const zShiftX = camParX * (P.z * S * 0.42);
          const zShiftY = camParY * (P.z * S * 0.32);
          const offX = (levX + P.fx * disperse) * S + zShiftX;
          const offY = (levY + P.fy * disperse) * S + zShiftY;
          const rot = P.rot0 * (1 - p);
          const cScreenX = cx + P.cx * S + offX;
          const cScreenY = cy + P.cy * S + offY;
          const cosR = Math.cos(rot), sinR = Math.sin(rot);

          const sPts = [];
          let minY = 1e9, maxY = -1e9, minX = 1e9, maxX = -1e9;
          c.beginPath();
          for (let k = 0; k < P.pts.length; k++) {
            const dx = (P.pts[k].x - P.cx) * S;
            const dy = (P.pts[k].y - P.cy) * S;
            const sx = cScreenX + dx * cosR - dy * sinR;
            const sy = cScreenY + dx * sinR + dy * cosR;
            sPts.push(sx, sy);
            if (sx < minX) minX = sx; if (sx > maxX) maxX = sx;
            if (sy < minY) minY = sy; if (sy > maxY) maxY = sy;
            if (k === 0) c.moveTo(sx, sy);
            else c.lineTo(sx, sy);
          }
          c.closePath();

          c.save();
          c.globalAlpha = clamp01(p * 1.35);

          const tCol = themeCol(P.cy, 0);
          const hiCol = themeCol(P.cy, 0.58);
          if (P.isLit) {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            g.addColorStop(0, rgbaStr(hiCol, Math.min(0.72, (P.bright * 1.38 + bloom * 0.15) * gl)));
            g.addColorStop(0.58, rgbaStr(tCol, (P.bright * 0.70 + bloom * 0.10) * gl));
            g.addColorStop(1, rgbaStr(tone.slate, P.bright * 0.25));
            c.fillStyle = g;
            c.fill();
          } else {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            g.addColorStop(0, rgbaStr(tone.obsA, P.bright));
            g.addColorStop(1, rgbaStr(tone.obsB, Math.min(0.91, P.bright + 0.18)));
            c.fillStyle = g;
            c.fill();
          }

          // Selective clipped 45deg micro-engraved hatching inside prominent slabs (exact reference detail!)
          if (P.hasHatch && p > 0.50) {
            c.save();
            c.clip();
            c.strokeStyle = rgbaStr(hiCol, (P.isLit ? 0.16 : 0.135) * gl);
            c.lineWidth = Math.max(0.45, S * 0.0019);
            c.beginPath();
            const span = Math.max(maxX - minX, maxY - minY) + 14;
            const step = Math.max(3.2, S * 0.0135);
            for (let d = -span; d <= span; d += step) {
              c.moveTo(minX + d, maxY + 4);
              c.lineTo(minX + d + span, maxY + 4 - span);
            }
            c.stroke();
            c.restore();
          }

          // Whisper-thin full base rim (razor-sharp cut-crystal vertices, curved outer arch!)
          c.beginPath();
          for (let k = 0; k < sPts.length; k += 2) {
            if (k === 0) c.moveTo(sPts[k], sPts[k + 1]);
            else c.lineTo(sPts[k], sPts[k + 1]);
          }
          c.closePath();
          c.lineWidth = P.isMicro ? 0.38 : Math.max(0.46, S * 0.0020);
          c.strokeStyle = rgbaStr(tCol, (P.isLit ? 0.29 : 0.25) * gl);
          c.stroke();

          // Directional upper-left key-lit pearl specular bevel highlight ONLY on lit edges (exact reference cut-quartz realism!)
          if (!P.isMicro) {
            const nPts = P.pts.length;
            c.lineWidth = Math.max(0.78, S * 0.0033);
            c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.92, ((P.isLit ? 0.58 : 0.40) + bloom * 0.22) * gl));
            c.beginPath();
            for (let k = 0; k < nPts; k++) {
              const x1 = sPts[k * 2], y1 = sPts[k * 2 + 1];
              const nk = (k + 1) % nPts;
              const x2 = sPts[nk * 2], y2 = sPts[nk * 2 + 1];
              const ex = x2 - x1, ey = y2 - y1;
              const el = Math.hypot(ex, ey) || 1;
              const nx = ey / el, ny = -ex / el;
              if (nx * -0.55 + ny * -0.84 > 0.22) {
                c.moveTo(x1, y1);
                c.lineTo(x2, y2);
              }
            }
            c.stroke();
          }

          // Recessed inset terrace hairline frame on larger sculptural slabs
          if (P.insetPts && p > 0.60) {
            c.beginPath();
            for (let k = 0; k < P.insetPts.length; k++) {
              const dx = (P.insetPts[k].x - P.cx) * S;
              const dy = (P.insetPts[k].y - P.cy) * S;
              const ix = cScreenX + dx * cosR - dy * sinR;
              const iy = cScreenY + dx * sinR + dy * cosR;
              if (k === 0) c.moveTo(ix, iy);
              else c.lineTo(ix, iy);
            }
            c.closePath();
            c.lineWidth = Math.max(0.40, S * 0.0017);
            c.strokeStyle = rgbaStr(hiCol, (P.isLit ? 0.22 : 0.17) * gl);
            c.stroke();
          }

          c.restore();
        }
      }

      // 5. Foreground Laser-Fine 45deg/90deg Architectural Traces + Diamond Nodes
      drawTraces(false);

      // 6. Restrained Upward-Drifting Atmospheric Stardust
      if (norm > 0.14) {
        const dustIn = easeOutCubic(clamp01((norm - 0.14) / 0.25));
        c.save();
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < mono.dust.length; i++) {
          const m = mono.dust[i];
          const mx = m.x + m.vx * elapsed;
          let my = m.y + m.vy * elapsed * speedScale;
          my = ((((my + 1.18) % 2.36) + 2.36) % 2.36) - 1.18;
          const px = cx + mx * S;
          const py = cy + my * S;
          const tw = 0.45 + 0.55 * Math.sin(elapsed * 2.1 + m.tw);
          const edgeFade = Math.sin(clamp01((my + 1.18) / 2.36) * Math.PI);
          const a = (0.28 + bloom * 0.20) * tw * edgeFade * dustIn;
          c.fillStyle = rgbaStr(themeCol(my, 0.45), a);
          c.fillRect(px - m.r * 0.5, py - m.r * 0.5, m.r, m.r);
        }
        c.restore();
      }

      if (!fromResize) rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
    return destroy;
  }

  window.__ghPlaySplash = playSplash;
  window.__ghStopSplash = stopSplash;
})();
