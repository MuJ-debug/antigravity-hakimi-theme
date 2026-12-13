// Antigravity Hakimi Starlight — Tectonic Crystal Monolith Live-Coding Splash (v10.82 Sci-Fi Precision Edition)
// Features:
//  - 3D Chiseled Extrusion Side-Walls, Sub-Surface Tectonic Fault Core Filament & Oblique Specular Light Sweep
//  - Recursive BSP Tectonic Fracturing, Value-Inversion Fault, 45deg Micro-Engraved Louver Hatching & Seam Flakes
//  - Zero-G Antigravity Vertical Flux Streamlines, Dual-DOF Graviton Diamond Motes & Damped 3D Cursor Parallax
//  - Procedural Multi-Track Stereo WebAudio Sci-Fi Antigravity Soundscape (Sub-G Field Ignition, Quantum FM Telemetry,
//    Crystalline Shear Convergence, Magnetic Phase-Lock Impact + Lydian Space Reverb Bloom, Zero-G Air Dissolve)
//  - Supports "full" (4.85s) and "fast" (2.65s) modes, plus instant 1-click "Don't auto-show" opt-out.
(function installAntigravityHakimiSplash() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const OVERLAY_ID = "gh-splash-overlay";
  const STYLE_ID = "gh-splash-style";

  const PRESET_TONES = {
    crystal: {
      bg0: "#0a091b",
      bg1: "#12102d",
      bg2: "#1a1338",
      pearl: [245, 243, 255],
      peri: [164, 188, 255],
      lav: [198, 184, 252],
      sakura: [234, 176, 224],
      slate: [112, 120, 180],
      cliffLit: [74, 82, 138],
      cliffDark: [9, 8, 24],
      obsA: [24, 18, 54],
      obsB: [11, 10, 30],
      tag: "CRYSTAL · QUARTZ",
    },
    velvet: {
      bg0: "#080715",
      bg1: "#110f28",
      bg2: "#1b1230",
      pearl: [248, 242, 232],
      peri: [176, 190, 244],
      lav: [214, 196, 244],
      sakura: [236, 184, 212],
      slate: [122, 120, 168],
      cliffLit: [82, 78, 128],
      cliffDark: [8, 7, 20],
      obsA: [22, 17, 46],
      obsB: [10, 9, 25],
      tag: "VELVET · OBSIDIAN",
    },
    aurora: {
      bg0: "#090b20",
      bg1: "#12183e",
      bg2: "#211440",
      pearl: [244, 248, 255],
      peri: [146, 200, 255],
      lav: [194, 184, 255],
      sakura: [240, 172, 228],
      slate: [110, 130, 194],
      cliffLit: [68, 92, 152],
      cliffDark: [8, 10, 26],
      obsA: [22, 20, 58],
      obsB: [10, 11, 32],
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

  // Exact Antigravity S-flare Arch parametric contour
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

    const baseA = sampleClosedAgySilhouette(76, 22);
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
        ? pts.map((p) => ({ x: pcx + (p.x - pcx) * 0.76, y: pcy + (p.y - pcy) * 0.76 }))
        : null;
      // Prominent lower-right leg louver engraving + 4 mid/upper crystal hatched facets (matches reference monolith!)
      const isRightLegLouver = pcx > 0.18 && pcy > 0.10 && st.area > 0.010;
      const hasHatch = isRightLegLouver || (st.area > 0.010 && hatchCount < 5 && (i % 3 === 1));
      if (hasHatch && !isRightLegLouver) hatchCount++;

      const z = (isLit ? 0.032 : 0.012) + (rand() - 0.5) * 0.044;
      const bright = isLit ? 0.15 + rand() * 0.21 : 0.58 + rand() * 0.24;
      const phase = rand() * Math.PI * 2;
      const amp = 0.0024 + rand() * 0.0044;
      const distFromSpine = Math.abs(pcx) + Math.abs(pcy + 0.08) * 0.45;
      // 3D chiseled slab thickness (in normalized S units)
      const depthThick = st.area > 0.014 ? 0.0145 : st.area > 0.006 ? 0.0105 : 0.0070;
      plates.push({
        pts,
        insetPts,
        cx: pcx,
        cy: pcy,
        area: st.area,
        z,
        depthThick,
        isLit,
        bright,
        hasHatch,
        louverDense: isRightLegLouver,
        isMicro: false,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(distFromSpine * 0.85 + ((i * 17) % 11) * 0.014),
        rot0: (((i * 29) % 19) / 18 - 0.5) * 0.34,
      });
    }

    // 48 multi-scale razor micro-splinters & inner-fault flakes shearing off the flanks & central canyon
    for (let i = 0; i < 48; i++) {
      const isFaultFlake = i >= 34;
      const isMicro = i >= 14;
      let sx, sy, thrustAng, side, len, wid;
      if (isFaultFlake) {
        // Fine detached crystal splinters suspended directly along the central tectonic fault & lower arch
        sy = -0.44 + ((i - 34) / 13) * 0.86 + (rand() - 0.5) * 0.05;
        const faultCenter = -0.02 + sy * 0.068;
        side = rand() < 0.5 ? -1 : 1;
        sx = faultCenter + (rand() - 0.5) * 0.055;
        thrustAng = -1.42 + (rand() - 0.5) * 0.52;
        len = 0.011 + rand() * 0.026;
        wid = len * (0.15 + rand() * 0.18);
      } else {
        const u = -0.96 + (1.92 * ((i * 7) % 34)) / 33 + (rand() - 0.5) * 0.12;
        const base = agyLocal(u, rand() < 0.76 ? 1.0 : 0.0);
        side = u < 0 ? -1 : 1;
        const dist = isMicro ? 0.02 + Math.pow(rand(), 1.2) * 0.32 : 0.03 + Math.pow(rand(), 1.4) * 0.20;
        thrustAng = side < 0 ? -1.16 + (rand() - 0.5) * 0.36 : 1.16 + (rand() - 0.5) * 0.36;
        sx = base.x + side * dist * (0.50 + rand() * 0.75);
        sy = base.y + (rand() - 0.5) * dist * 1.35 - 0.02;
        len = isMicro ? 0.012 + Math.pow(rand(), 1.8) * 0.038 : 0.026 + Math.pow(rand(), 1.6) * 0.082;
        wid = len * (0.14 + rand() * 0.20);
      }
      const ca = Math.cos(thrustAng), sa = Math.sin(thrustAng);
      const nx = -sa, ny = ca;
      const pts = [
        { x: sx - ca * len * 0.55, y: sy - sa * len * 0.55 },
        { x: sx + ca * len * 0.10 + nx * wid, y: sy + sa * len * 0.10 + ny * wid },
        { x: sx + ca * len * 0.65, y: sy + sa * len * 0.65 },
        { x: sx - ca * len * 0.12 - nx * wid * 0.48, y: sy - sa * len * 0.12 - ny * wid * 0.48 },
      ];
      const faultX = -0.02 + sy * 0.068;
      const isLit = isFaultFlake ? true : sx < faultX ? rand() < 0.76 : rand() < 0.34;
      const z = (rand() - 0.32) * 0.18;
      const bright = isLit ? 0.22 + rand() * 0.28 : 0.52 + rand() * 0.24;
      const fx = ca * side + (rand() - 0.5) * 0.28;
      const fy = sa * side - 0.22;
      const phase = rand() * Math.PI * 2;
      const amp = isMicro ? 0.006 + rand() * 0.011 : 0.004 + rand() * 0.008;
      plates.push({
        pts,
        insetPts: null,
        cx: sx,
        cy: sy,
        area: isMicro ? 0.0005 : 0.0018,
        z,
        depthThick: 0.004,
        isLit,
        bright,
        hasHatch: false,
        louverDense: false,
        isMicro,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(0.34 + ((i * 13) % 17) * 0.036),
        rot0: (((i * 23) % 17) / 16 - 0.5) * 0.76,
      });
    }

    // Sort plates subtly back-to-front by Z so 3D chiseled extrusions layer naturally
    plates.sort((a, b) => a.z - b.z);

    // 17 Ultra-fine 45deg/90deg Twin-Channel Architectural Circuit Traces with hollow diamond nodes & spine hash-ticks
    const traceSpecs = [
      { back: false, z: 0.08, w: 0.85, a: 0.66, twin: 0.018, pulse: true, spd: 0.25, ticks: true, diamondIdx: 2, pts: [[-0.045, -1.20], [-0.045, -0.66], [-0.008, -0.623], [-0.008, -0.15], [0.020, -0.122], [0.020, 0.44], [-0.028, 0.488], [-0.028, 1.12]] },
      { back: true,  z: -0.04, w: 0.52, a: 0.32, twin: 0,     pulse: true, spd: 0.18, ticks: false, diamondIdx: -1, pts: [[0.036, -1.18], [0.036, -0.52], [0.094, -0.462], [0.094, 0.18], [0.046, 0.228], [0.046, 1.12]] },
      { back: false, z: 0.10, w: 0.82, a: 0.60, twin: -0.016, pulse: true, spd: 0.27, ticks: false, diamondIdx: 1, pts: [[-0.30, -0.68], [-0.115, -0.495], [-0.115, -0.22], [-0.205, -0.13], [-0.205, 0.14]] },
      { back: false, z: 0.07, w: 0.70, a: 0.50, twin: 0.016, pulse: true, spd: 0.21, ticks: false, diamondIdx: 2, pts: [[0.58, -0.88], [0.58, -0.34], [0.36, -0.12], [0.36, 0.30], [0.49, 0.43], [0.49, 0.98]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.26, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.68, -0.78], [0.68, -0.28], [0.45, -0.05], [0.45, 0.36], [0.57, 0.48], [0.57, 0.86]] },
      { back: true,  z: -0.03, w: 0.52, a: 0.34, twin: 0,     pulse: true, spd: 0.19, ticks: false, diamondIdx: 3, pts: [[-0.82, 0.70], [-0.46, 0.34], [-0.22, 0.34], [0.06, 0.06], [0.28, 0.06], [0.72, -0.38]] },
      { back: false, z: 0.08, w: 0.62, a: 0.46, twin: 0,     pulse: true, spd: 0.23, ticks: false, diamondIdx: 1, pts: [[-0.62, 0.60], [-0.34, 0.32], [-0.34, 0.14], [-0.18, -0.02]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.27, twin: 0,     pulse: true, spd: 0.16, ticks: false, diamondIdx: -1, pts: [[-0.56, -0.66], [-0.56, -0.30], [-0.34, -0.08], [-0.12, -0.08], [0.18, 0.22], [0.18, 0.78]] },
      { back: true,  z: -0.04, w: 0.42, a: 0.24, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.22, -0.74], [0.22, -0.44], [0.40, -0.26], [0.88, -0.26]] },
      { back: true,  z: -0.06, w: 0.42, a: 0.22, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[-0.72, -0.78], [-0.72, -0.22], [-0.50, 0.00], [-0.50, 0.48], [-0.68, 0.66]] },
      { back: false, z: 0.09, w: 0.60, a: 0.46, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: 2, pts: [[0.14, 0.42], [0.24, 0.52], [0.46, 0.52], [0.62, 0.68]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.21, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[-0.92, -0.42], [-0.36, -0.42], [-0.28, -0.50]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.21, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.18, 0.74], [0.46, 0.74], [0.60, 0.60]] },
      { back: false, z: 0.06, w: 0.56, a: 0.40, twin: 0,     pulse: true, spd: 0.21, ticks: false, diamondIdx: 1, pts: [[-0.44, 0.46], [-0.28, 0.46], [-0.14, 0.32], [-0.14, 0.16]] },
      { back: true,  z: -0.05, w: 0.42, a: 0.23, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, pts: [[0.88, -0.10], [0.52, -0.10], [0.36, 0.06], [0.36, 0.56]] },
      { back: false, z: 0.09, w: 0.52, a: 0.40, twin: 0,     pulse: true, spd: 0.22, ticks: false, diamondIdx: 1, pts: [[0.16, -0.62], [0.04, -0.50], [0.04, -0.26]] },
      { back: false, z: 0.07, w: 0.50, a: 0.38, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: 2, pts: [[-0.58, 0.18], [-0.42, 0.18], [-0.32, 0.28], [-0.32, 0.66]] },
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
    for (let i = 0; i < 18; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 0.18 + rand() * 0.76;
      const cx0 = Math.cos(ang) * rad * 0.86;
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
        a: 0.06 + rand() * 0.085,
      });
    }

    // Dual-DOF Antigravity Graviton Particles (micro-diamonds + soft bokeh orbs)
    const dust = [];
    for (let i = 0; i < 92; i++) {
      const isDiamond = i % 4 === 0;
      dust.push({
        x: (rand() * 2 - 1) * 1.05,
        y: (rand() * 2 - 1) * 1.18,
        z: (rand() - 0.35) * 0.28,
        vy: -(0.028 + rand() * 0.065),
        vx: (rand() - 0.5) * 0.011,
        r: isDiamond ? 1.35 + rand() * 1.25 : 0.55 + Math.pow(rand(), 2.1) * 1.55,
        isDiamond,
        tw: rand() * Math.PI * 2,
      });
    }

    // 14 Vertical Zero-G Lift Flux Filaments
    const fluxLines = [];
    for (let i = 0; i < 14; i++) {
      fluxLines.push({
        x: -1.05 + (i / 13) * 2.10 + (rand() - 0.5) * 0.08,
        yOff: rand() * 2.4,
        len: 0.22 + rand() * 0.38,
        spd: 0.22 + rand() * 0.26,
        a: 0.055 + rand() * 0.075,
        z: -0.08 + rand() * 0.14,
      });
    }

    cachedMonolith = { perm, plates, traces, bgShards, dust, fluxLines };
    return cachedMonolith;
  }

  // Fast 2D Perlin FBM for mineral mist (evaluated ONCE into a compact 360x360 offscreen texture)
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
        const dA = Math.hypot(lx * 1.06, (ly + 0.03) * 0.76);
        const env = Math.exp(-dA * dA * 1.78);
        if (env < 0.020) continue;
        const wx = fbm2(mono.perm, lx * 2.15 + 3.4, ly * 2.15 - 1.8);
        const wy = fbm2(mono.perm, lx * 2.15 - 5.2, ly * 2.15 + 6.1);
        const n = fbm2(mono.perm, lx * 2.4 + wx * 1.2, ly * 2.4 + wy * 1.2);
        const cloud = clamp01((n + 0.32) * 1.42);
        const density = Math.pow(cloud, 2.25) * env;
        if (density < 0.013) continue;
        const faultGlow = Math.exp(-Math.pow((lx - faultX) / 0.25, 2));
        const col = lerpRgb(tone.slate, bCol, 0.36 + faultGlow * 0.56);
        const o = (y * MW + x) * 4;
        d[o] = col[0];
        d[o + 1] = col[1];
        d[o + 2] = col[2];
        d[o + 3] = Math.round(Math.min(0.34, density * 0.46) * 255);
      }
    }
    mc.putImageData(img, 0, 0);

    // Optically blurred deep-field bokeh crystal shards baked into the mineral mist
    mc.save();
    mc.filter = "blur(5.5px)";
    for (let i = 0; i < mono.bgShards.length; i++) {
      const sh = mono.bgShards[i];
      mc.fillStyle = rgbaStr(themeCol(sh.cy, 0.12), sh.a);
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

  // Restrained watchmaker-delicate syntax highlighter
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

  // ============================================================================
  // PROCEDURAL MULTI-TRACK STEREO WEBAUDIO SCI-FI ANTIGRAVITY SOUND ENGINE
  // ============================================================================
  // Layers:
  //  1. Sub-Gravity Field Ignition: Detuned A1 (55Hz) + E2 (82.4Hz) inverse-gravity pitch-lift drone
  //     + stereo vacuum depressurization air-lift bandpass sweep
  //  2. Quantum Telemetry Micro-Pulses: High-tech glassy FM quartz transients + bus-lock harmonic chirps
  //  3. Tectonic Crystal Shear Convergence: Inharmonic FM quartz resonance + magnetic harmonic riser
  //  4. Phase-Lock Singularity Impact: Tight sci-fi sub-bass drop (142Hz -> 38Hz) + diamond bevel snap
  //     + lush stereo Lydian space chord (A2-E3-B3-D#4-E4-B4) through procedural Space Convolver Reverb
  //  5. Zero-G Dissolve Air Tail: Weightless high-altitude harmonic shimmer release
  function createAntigravitySoundEngine(enabled, totalDur) {
    const noop = {
      igniteField() {},
      telemetryTick() {},
      stageLock() {},
      tectonicConverge() {},
      phaseLockImpact() {},
      dissolveTail() {},
      fadeOutAndClose() {},
    };
    if (!enabled) return noop;

    let ac = null;
    let masterGain = null;
    let dryBus = null;
    let wetBus = null;
    let closing = false;
    let panFlip = 1;

    const initGraph = () => {
      if (closing) return null;
      if (ac) {
        if (ac.state === "suspended") ac.resume().catch(() => {});
        return ac;
      }
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ac = new Ctx();
        if (ac.state === "suspended") ac.resume().catch(() => {});

        const comp = ac.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, ac.currentTime);
        comp.knee.setValueAtTime(18, ac.currentTime);
        comp.ratio.setValueAtTime(4, ac.currentTime);
        comp.attack.setValueAtTime(0.004, ac.currentTime);
        comp.release.setValueAtTime(0.18, ac.currentTime);

        masterGain = ac.createGain();
        masterGain.gain.setValueAtTime(0.82, ac.currentTime);

        dryBus = ac.createGain();
        dryBus.gain.setValueAtTime(0.86, ac.currentTime);

        wetBus = ac.createGain();
        wetBus.gain.setValueAtTime(0.42, ac.currentTime);

        // Build compact 1.35s stereo space-cathedral impulse response in <2ms
        const sr = ac.sampleRate || 48000;
        const irLen = Math.floor(sr * 1.35);
        const irBuf = ac.createBuffer(2, irLen, sr);
        const chL = irBuf.getChannelData(0);
        const chR = irBuf.getChannelData(1);
        let lpL = 0, lpR = 0;
        let s = 918273645;
        for (let i = 0; i < irLen; i++) {
          const u = i / irLen;
          // Smooth 22ms pre-swell into weightless exponential tail
          const env = Math.min(1, i / (sr * 0.022)) * Math.pow(1 - u, 2.65);
          s = (s * 1664525 + 1013904223) >>> 0;
          const nL = (s / 2147483648) - 1;
          s = (s * 1664525 + 1013904223) >>> 0;
          const nR = (s / 2147483648) - 1;
          // Progressive high-frequency air absorption
          const damp = 0.24 + (1 - u) * 0.42;
          lpL += (nL - lpL) * damp;
          lpR += (nR - lpR) * damp;
          chL[i] = lpL * env * 0.55;
          chR[i] = lpR * env * 0.55;
        }
        const convolver = ac.createConvolver();
        convolver.buffer = irBuf;

        dryBus.connect(comp);
        wetBus.connect(convolver);
        convolver.connect(comp);
        comp.connect(masterGain);
        masterGain.connect(ac.destination);
        return ac;
      } catch {
        ac = null;
        return null;
      }
    };

    const makeNoiseBuffer = (ctx, seconds) => {
      const sr = ctx.sampleRate || 48000;
      const len = Math.max(256, Math.floor(sr * seconds));
      const buf = ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      let s = 135792468;
      for (let i = 0; i < len; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        const w = (s / 2147483648) - 1;
        // Pink-tilted sci-fi air texture (smooth, zero harsh white-noise hiss!)
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.04) * 2.6;
      }
      return buf;
    };

    const connectPanned = (ctx, srcNode, panVal, dryAmt, wetAmt) => {
      let tail = srcNode;
      if (typeof ctx.createStereoPanner === "function") {
        const p = ctx.createStereoPanner();
        p.pan.setValueAtTime(Math.max(-1, Math.min(1, panVal)), ctx.currentTime);
        srcNode.connect(p);
        tail = p;
      }
      if (dryAmt > 0 && dryBus) {
        const gd = ctx.createGain();
        gd.gain.setValueAtTime(dryAmt, ctx.currentTime);
        tail.connect(gd);
        gd.connect(dryBus);
      }
      if (wetAmt > 0 && wetBus) {
        const gw = ctx.createGain();
        gw.gain.setValueAtTime(wetAmt, ctx.currentTime);
        tail.connect(gw);
        gw.connect(wetBus);
      }
    };

    return {
      // Stage 0: Deep Zero-G Sub-Gravity Field Ignition + Vacuum Depressurization Lift
      igniteField() {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime + 0.01;
          const dur = Math.min(3.4, totalDur * 0.72);

          // 1a. Sub-bass inverse-gravity levitation hum (41.2Hz E1 -> 55.0Hz A1 + 82.41Hz E2 fifth)
          const subLp = ctx.createBiquadFilter();
          subLp.type = "lowpass";
          subLp.Q.setValueAtTime(2.4, t0);
          subLp.frequency.setValueAtTime(75, t0);
          subLp.frequency.exponentialRampToValueAtTime(340, t0 + dur * 0.52);
          subLp.frequency.exponentialRampToValueAtTime(130, t0 + dur);

          const subG = ctx.createGain();
          subG.gain.setValueAtTime(0.0001, t0);
          subG.gain.linearRampToValueAtTime(0.115, t0 + 0.34);
          subG.gain.setValueAtTime(0.105, t0 + dur * 0.58);
          subG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

          const voices = [
            { type: "sine", f0: 41.20, f1: 55.00, gain: 0.75 },
            { type: "triangle", f0: 41.55, f1: 55.38, gain: 0.42 },
            { type: "triangle", f0: 61.74, f1: 82.41, gain: 0.34 },
          ];
          voices.forEach((v) => {
            const osc = ctx.createOscillator();
            const vg = ctx.createGain();
            osc.type = v.type;
            osc.frequency.setValueAtTime(v.f0, t0);
            osc.frequency.exponentialRampToValueAtTime(v.f1, t0 + Math.min(1.15, dur * 0.38));
            vg.gain.setValueAtTime(v.gain, t0);
            osc.connect(vg);
            vg.connect(subLp);
            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
          });
          subLp.connect(subG);
          connectPanned(ctx, subG, 0, 0.95, 0.32);

          // 1b. Stereo vacuum depressurization air-lift sweep
          const nSrc = ctx.createBufferSource();
          nSrc.buffer = makeNoiseBuffer(ctx, Math.min(1.6, dur * 0.5));
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.Q.setValueAtTime(3.6, t0);
          bp.frequency.setValueAtTime(190, t0);
          bp.frequency.exponentialRampToValueAtTime(1520, t0 + Math.min(1.35, dur * 0.45));
          const ng = ctx.createGain();
          ng.gain.setValueAtTime(0.0001, t0);
          ng.gain.linearRampToValueAtTime(0.048, t0 + 0.18);
          ng.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(1.45, dur * 0.48));
          nSrc.connect(bp);
          bp.connect(ng);
          connectPanned(ctx, ng, -0.18, 0.65, 0.65);
          nSrc.start(t0);
        } catch {}
      },

      // Stage 1a: Crisp Quantum FM Crystal Micro-Transient during live-coding stream
      telemetryTick(stepIdx = 0) {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime;
          const baseFreqs = [2480, 2790, 3136, 3322, 2960, 3520];
          const cf = baseFreqs[stepIdx % baseFreqs.length];

          // 2-operator glassy FM quartz micro-click (18ms — zero toy beep, pure sci-fi precision!)
          const mod = ctx.createOscillator();
          const modG = ctx.createGain();
          mod.type = "sine";
          mod.frequency.setValueAtTime(cf * 1.414, t0);
          modG.gain.setValueAtTime(cf * 0.65, t0);
          modG.gain.exponentialRampToValueAtTime(1, t0 + 0.016);

          const car = ctx.createOscillator();
          car.type = "sine";
          car.frequency.setValueAtTime(cf, t0);
          mod.connect(modG);
          modG.connect(car.frequency);

          const hp = ctx.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.setValueAtTime(1750, t0);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(0.018, t0 + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.024);

          car.connect(hp);
          hp.connect(g);
          panFlip = -panFlip;
          connectPanned(ctx, g, panFlip * 0.24, 0.85, 0.22);

          mod.start(t0);
          car.start(t0);
          mod.stop(t0 + 0.028);
          car.stop(t0 + 0.028);
        } catch {}
      },

      // Stage 1b: Subtle Quantum Data-Bus Confirmation Chirp when each code statement locks
      stageLock(stageIdx = 0) {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime;
          const pairs = [
            [880.0, 1318.51],   // A5 -> E6
            [987.77, 1479.98],  // B5 -> F#6
            [1108.73, 1661.22], // C#6 -> G#6
            [1318.51, 1975.53], // E6 -> B6
          ];
          const pair = pairs[stageIdx % pairs.length];
          pair.forEach((freq, k) => {
            const st = t0 + k * 0.036;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, st);
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(0.024, st + 0.005);
            g.gain.exponentialRampToValueAtTime(0.0001, st + 0.17);
            osc.connect(g);
            connectPanned(ctx, g, (k === 0 ? -0.22 : 0.22), 0.72, 0.55);
            osc.start(st);
            osc.stop(st + 0.19);
          });
        } catch {}
      },

      // Stage 2: Tectonic Crystal Shear & Magnetic Zero-G Convergence Riser
      tectonicConverge() {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime;
          const dur = Math.max(0.75, totalDur * 0.34);

          // Shimmering inharmonic cut-quartz partials gliding upward into harmonic alignment
          const partials = [
            { f0: 293.66, f1: 440.00, pan: -0.42, gain: 0.026 },
            { f0: 440.00, f1: 659.25, pan: 0.42,  gain: 0.022 },
            { f0: 622.25, f1: 987.77, pan: -0.25, gain: 0.016 },
          ];
          partials.forEach((pt) => {
            const osc = ctx.createOscillator();
            const mod = ctx.createOscillator();
            const modG = ctx.createGain();
            const g = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(pt.f0, t0);
            osc.frequency.exponentialRampToValueAtTime(pt.f1, t0 + dur);

            mod.type = "sine";
            mod.frequency.setValueAtTime(pt.f0 * 2.756, t0);
            modG.gain.setValueAtTime(18, t0);
            modG.gain.exponentialRampToValueAtTime(0.5, t0 + dur);
            mod.connect(modG);
            modG.connect(osc.frequency);

            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(pt.gain, t0 + dur * 0.62);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.12);

            osc.connect(g);
            connectPanned(ctx, g, pt.pan, 0.55, 0.80);
            mod.start(t0);
            osc.start(t0);
            mod.stop(t0 + dur + 0.15);
            osc.stop(t0 + dur + 0.15);
          });

          // Magnetic field shear sweep (resonant bandpass air convergence)
          const nSrc = ctx.createBufferSource();
          nSrc.buffer = makeNoiseBuffer(ctx, dur + 0.1);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.Q.setValueAtTime(5.5, t0);
          bp.frequency.setValueAtTime(340, t0);
          bp.frequency.exponentialRampToValueAtTime(1860, t0 + dur);
          const ng = ctx.createGain();
          ng.gain.setValueAtTime(0.0001, t0);
          ng.gain.linearRampToValueAtTime(0.036, t0 + dur * 0.78);
          ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.06);
          nSrc.connect(bp);
          bp.connect(ng);
          connectPanned(ctx, ng, 0.15, 0.55, 0.75);
          nSrc.start(t0);
        } catch {}
      },

      // Stage 3: Hero Antigravity Phase-Lock Impact + Weightless Lydian Space Chord Bloom
      phaseLockImpact() {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime;

          // 3a. Tight Sci-Fi Sub-Bass Singularity Drop (142Hz -> 38Hz punch)
          const sub = ctx.createOscillator();
          const subG = ctx.createGain();
          sub.type = "sine";
          sub.frequency.setValueAtTime(142, t0);
          sub.frequency.exponentialRampToValueAtTime(46, t0 + 0.085);
          sub.frequency.exponentialRampToValueAtTime(36, t0 + 0.36);
          subG.gain.setValueAtTime(0.0001, t0);
          subG.gain.linearRampToValueAtTime(0.19, t0 + 0.008);
          subG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
          sub.connect(subG);
          connectPanned(ctx, subG, 0, 1.0, 0.18);
          sub.start(t0);
          sub.stop(t0 + 0.45);

          // 3b. Crystalline Diamond Bevel Lock Snap (3600Hz -> 1320Hz glassy transient)
          const snap = ctx.createOscillator();
          const snapMod = ctx.createOscillator();
          const snapModG = ctx.createGain();
          const snapG = ctx.createGain();
          snap.type = "sine";
          snap.frequency.setValueAtTime(3520, t0);
          snap.frequency.exponentialRampToValueAtTime(1318.5, t0 + 0.055);
          snapMod.type = "sine";
          snapMod.frequency.setValueAtTime(4978, t0);
          snapModG.gain.setValueAtTime(620, t0);
          snapModG.gain.exponentialRampToValueAtTime(1, t0 + 0.05);
          snapMod.connect(snapModG);
          snapModG.connect(snap.frequency);
          snapG.gain.setValueAtTime(0.0001, t0);
          snapG.gain.linearRampToValueAtTime(0.048, t0 + 0.003);
          snapG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
          snap.connect(snapG);
          connectPanned(ctx, snapG, 0, 0.78, 0.72);
          snapMod.start(t0);
          snap.start(t0);
          snapMod.stop(t0 + 0.20);
          snap.stop(t0 + 0.20);

          // 3c. Weightless Lydian Antigravity Space Chord Swell (A2 - E3 - B3 - D#4 - E4 - B4)
          //     Iconic deep-space levitation harmony with wide stereo imaging & space reverb bloom
          const chordDur = Math.max(1.25, totalDur * 0.40);
          const notes = [
            { f: 110.00, type: "triangle", pan: 0.0,   g: 0.055, d: 0.00 }, // A2
            { f: 164.81, type: "triangle", pan: -0.35, g: 0.042, d: 0.02 }, // E3
            { f: 246.94, type: "sine",     pan: 0.35,  g: 0.038, d: 0.04 }, // B3 (add9)
            { f: 311.13, type: "sine",     pan: -0.52, g: 0.028, d: 0.06 }, // D#4 (Lydian #11 sci-fi color!)
            { f: 329.63, type: "sine",     pan: 0.48,  g: 0.034, d: 0.07 }, // E4
            { f: 493.88, type: "sine",     pan: 0.18,  g: 0.024, d: 0.09 }, // B4
            { f: 880.00, type: "sine",     pan: -0.22, g: 0.015, d: 0.11 }, // A5 crystalline crown
          ];
          const padLp = ctx.createBiquadFilter();
          padLp.type = "lowpass";
          padLp.Q.setValueAtTime(1.2, t0);
          padLp.frequency.setValueAtTime(2400, t0);
          padLp.frequency.exponentialRampToValueAtTime(920, t0 + chordDur);

          notes.forEach((n) => {
            const st = t0 + n.d;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = n.type;
            // Micro-lift pitch bend (+3 cents settling) gives organic zero-G suspension feel
            osc.frequency.setValueAtTime(n.f * 0.996, st);
            osc.frequency.exponentialRampToValueAtTime(n.f, st + 0.12);
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(n.g, st + 0.09);
            g.gain.exponentialRampToValueAtTime(0.0001, st + chordDur);
            osc.connect(g);
            if (n.type === "triangle") {
              g.connect(padLp);
            } else {
              connectPanned(ctx, g, n.pan, 0.52, 0.92);
            }
            osc.start(st);
            osc.stop(st + chordDur + 0.08);
          });
          connectPanned(ctx, padLp, 0, 0.65, 0.85);
        } catch {}
      },

      // Stage 4: Ethereal Zero-G De-materialization Shimmer Release
      dissolveTail() {
        const ctx = initGraph();
        if (!ctx || closing) return;
        try {
          const t0 = ctx.currentTime;
          [880.0, 1318.51, 1760.0].forEach((f, idx) => {
            const st = t0 + idx * 0.045;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, st);
            osc.frequency.exponentialRampToValueAtTime(f * 1.004, st + 0.55);
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(0.014 / (idx + 1), st + 0.05);
            g.gain.exponentialRampToValueAtTime(0.0001, st + 0.62);
            osc.connect(g);
            connectPanned(ctx, g, (idx - 1) * 0.35, 0.35, 0.95);
            osc.start(st);
            osc.stop(st + 0.66);
          });
        } catch {}
      },

      fadeOutAndClose() {
        if (closing) return;
        closing = true;
        if (!ac) return;
        try {
          const ctx = ac;
          if (masterGain && ctx.state === "running") {
            const t = ctx.currentTime;
            masterGain.gain.cancelScheduledValues(t);
            masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value || 0.8), t);
            masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
            setTimeout(() => {
              try { if (ctx.state !== "closed") ctx.close().catch(() => {}); } catch {}
            }, 170);
          } else {
            if (ctx.state !== "closed") ctx.close().catch(() => {});
          }
        } catch {}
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
    const version = String(opts.version || "10.82");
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
          radial-gradient(ellipse 68% 72% at 52% 45%, rgba(${tone.lav.join(",")}, 0.095), transparent 68%),
          radial-gradient(ellipse 85% 70% at 22% 84%, rgba(${tone.peri.join(",")}, 0.065), transparent 64%),
          radial-gradient(ellipse 80% 68% at 82% 20%, rgba(${tone.sakura.join(",")}, 0.065), transparent 64%),
          linear-gradient(160deg, ${tone.bg0} 0%, ${tone.bg1} 54%, ${tone.bg2} 100%);
        -webkit-backdrop-filter: blur(22px) saturate(150%);
        backdrop-filter: blur(22px) saturate(150%);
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
        opacity: 0.036;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
        mix-blend-mode: screen;
      }
      /* Precision Watchmaker Corner L-Reticles */
      #${OVERLAY_ID} .ghs-reticle {
        position: absolute;
        width: 11px;
        height: 11px;
        pointer-events: none;
        opacity: 0.34;
      }
      #${OVERLAY_ID} .ghs-reticle.tl { top: 18px; left: 22px; border-top: 1px solid ${periCss}; border-left: 1px solid ${periCss}; }
      #${OVERLAY_ID} .ghs-reticle.tr { top: 18px; right: 22px; border-top: 1px solid ${periCss}; border-right: 1px solid ${periCss}; }
      #${OVERLAY_ID} .ghs-reticle.bl { bottom: 18px; left: 22px; border-bottom: 1px solid ${sakuraCss}; border-left: 1px solid ${sakuraCss}; }
      #${OVERLAY_ID} .ghs-reticle.br { bottom: 18px; right: 22px; border-bottom: 1px solid ${sakuraCss}; border-right: 1px solid ${sakuraCss}; opacity: 0.18; }
      #${OVERLAY_ID} .ghs-meta-top {
        position: absolute;
        top: 26px;
        left: 36px;
        right: 36px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 10px;
        letter-spacing: 0.22em;
        color: rgba(${tone.pearl.join(",")}, 0.46);
        pointer-events: none;
      }
      #${OVERLAY_ID} .ghs-meta-right {
        display: inline-flex;
        align-items: center;
        gap: 14px;
      }
      #${OVERLAY_ID} .ghs-gvec {
        color: rgba(${tone.peri.join(",")}, 0.68);
        letter-spacing: 0.16em;
      }
      /* Frameless Editorial Live-Coding Rail */
      #${OVERLAY_ID} .ghs-rail {
        position: absolute;
        left: clamp(32px, 5.0vw, 80px);
        bottom: clamp(44px, 6.8vh, 76px);
        width: min(492px, calc(100vw - 64px));
        padding-left: 14px;
        padding-bottom: 8px;
        border-left: 1px solid rgba(${tone.peri.join(",")}, 0.26);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 11.2px;
        line-height: 1.76;
        color: rgba(${tone.pearl.join(",")}, 0.82);
        pointer-events: none;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-rail-prog {
        position: absolute;
        left: 14px;
        bottom: 0;
        height: 1px;
        width: 0%;
        background: linear-gradient(90deg, ${periCss}, ${lavCss} 55%, ${sakuraCss});
        box-shadow: 0 0 8px rgba(${tone.peri.join(",")}, 0.55);
      }
      #${OVERLAY_ID} .ghs-rail-head {
        font-size: 9.5px;
        letter-spacing: 0.20em;
        color: rgba(${tone.peri.join(",")}, 0.58);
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
        color: rgba(${tone.lav.join(",")}, 0.72);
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
        letter-spacing: 0.58em;
        padding-left: 0.58em;
        background: linear-gradient(90deg, rgba(${tone.pearl.join(",")}, 0.98) 0%, ${periCss} 48%, ${sakuraCss} 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 0 18px rgba(${tone.peri.join(",")}, 0.22));
      }
      #${OVERLAY_ID} .ghs-sub {
        margin-top: 8px;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 9.5px;
        letter-spacing: 0.34em;
        padding-left: 0.34em;
        color: rgba(${tone.peri.join(",")}, 0.52);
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
        #${OVERLAY_ID} .ghs-gvec { display: none; }
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    const root = document.createElement("div");
    root.id = OVERLAY_ID;
    root.innerHTML = `
      <canvas id="gh-splash-canvas"></canvas>
      <div class="ghs-reticle tl"></div>
      <div class="ghs-reticle tr"></div>
      <div class="ghs-reticle bl"></div>
      <div class="ghs-reticle br"></div>
      <div class="ghs-meta-top">
        <span>ANTIGRAVITY // TECTONIC MONOLITH</span>
        <span class="ghs-meta-right">
          <span class="ghs-gvec" id="ghs-gvec">G: 1.000g</span>
          <span id="ghs-clock">${tone.tag} · v${escapeHtml(version)}</span>
        </span>
      </div>
      <div class="ghs-rail" id="ghs-rail">
        <div class="ghs-rail-head">TECTONIC.BOOT.TS</div>
        <div id="ghs-rail-lines"></div>
        <div class="ghs-rail-prog" id="ghs-rail-prog"></div>
      </div>
      <div class="ghs-title" id="ghs-title">
        <div class="ghs-word">ANTIGRAVITY</div>
        <div class="ghs-sub">HAKIMI STARLIGHT · ZERO-G LOCKED · v${escapeHtml(version)}</div>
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
    const railProgEl = root.querySelector("#ghs-rail-prog");
    const titleEl = root.querySelector("#ghs-title");
    const clockEl = root.querySelector("#ghs-clock");
    const gvecEl = root.querySelector("#ghs-gvec");
    const btnMute = root.querySelector("#ghs-btn-mute");
    const btnSkip = root.querySelector("#ghs-btn-skip");

    // Concise, architectural code statements mapped 1:1 to the tectonic crystal stages (zero truncation!)
    const SCRIPT = [
      { s: 0.03, e: 0.15, txt: 'import { Fault, Monolith, Starlight } from "@agy/core";', stat: "" },
      { s: 0.15, e: 0.28, txt: 'await Fault.route({ axis: -0.02, traces: 17 });', stat: "17 TRACES" },
      { s: 0.28, e: 0.44, txt: `const arch = Monolith.fracture("A", { bsp: 8 });`, stat: `${mono.plates.length} SLABS` },
      { s: 0.44, e: 0.57, txt: 'await Starlight.lock(arch, { gravity: 0.00 });', stat: "0.00G LOCK" },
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

    const sound = createAntigravitySoundEngine(soundEnabled, TOTAL_DUR);
    let viewW = 1280, viewH = 800, curDpr = 1;
    let lastRenderPerf = -1;
    let mouseTargetX = 0, mouseTargetY = 0, mouseCurX = 0, mouseCurY = 0;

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

    const onPointerMove = (ev) => {
      mouseTargetX = ((ev.clientX / Math.max(1, viewW)) - 0.5) * 2;
      mouseTargetY = ((ev.clientY / Math.max(1, viewH)) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startPerf = performance.now();
    let skipAt = -1;
    let rafId = 0;
    let destroyed = false;
    let lastTickSnd = -1;
    let tickCount = 0;
    let cueIgnited = false;
    let cueConverge = false;
    let cuePhaseLock = false;
    let cueDissolve = false;

    const triggerSkip = () => {
      if (skipAt >= 0) return;
      skipAt = (performance.now() - startPerf) / 1000;
      root.style.pointerEvents = "none";
      sound.fadeOutAndClose();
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
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown, true);
      root.removeEventListener("pointerdown", onRootDown);
      sound.fadeOutAndClose();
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
      const norm = clamp01(elapsed / TOTAL_DUR);

      // Smooth damped 3D mouse parallax
      mouseCurX += (mouseTargetX - mouseCurX) * 0.08;
      mouseCurY += (mouseTargetY - mouseCurY) * 0.08;

      if (!cueIgnited) {
        cueIgnited = true;
        sound.igniteField();
      }

      let masterAlpha = 1;
      let masterScale = 1;
      if (skipAt >= 0) {
        const sp = clamp01((elapsed - skipAt) / 0.24);
        masterAlpha = 1 - easeOutCubic(sp);
        masterScale = 1 + 0.018 * sp;
        if (sp >= 1) { destroy(); return; }
      } else if (elapsed >= DISSOLVE_AT) {
        if (!cueDissolve) {
          cueDissolve = true;
          sound.dissolveTail();
        }
        root.style.pointerEvents = "none";
        const dp = clamp01((elapsed - DISSOLVE_AT) / (TOTAL_DUR - DISSOLVE_AT));
        masterAlpha = 1 - easeInOutCubic(dp);
        masterScale = 1 + 0.026 * easeOutCubic(dp);
        if (dp >= 1) { destroy(); return; }
      }
      root.style.opacity = masterAlpha.toFixed(3);
      root.style.transform = `scale(${masterScale.toFixed(4)})`;

      // Update live-coding rail — fades out cleanly BEFORE editorial wordmark enters
      const railFadeOut = easeInOutCubic(clamp01((norm - 0.60) / 0.07));
      railEl.style.opacity = (easeOutCubic(clamp01(norm / 0.07)) * (1 - railFadeOut)).toFixed(3);
      railEl.style.transform = `translateY(${(railFadeOut * 8).toFixed(1)}px)`;
      railProgEl.style.width = `${(clamp01(norm / 0.58) * 72).toFixed(1)}%`;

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
          if (typing && skipAt < 0 && elapsed - lastTickSnd > 0.068) {
            lastTickSnd = elapsed;
            sound.telemetryTick(tickCount++);
          }
          if (!typing && !nd.statDone) {
            nd.statDone = true;
            if (sp.stat) {
              nd.stat.textContent = sp.stat;
              if (skipAt < 0 && i < SCRIPT.length - 1) sound.stageLock(i);
            }
          }
        }
      }

      if (!cueConverge && skipAt < 0 && norm >= 0.19) {
        cueConverge = true;
        sound.tectonicConverge();
      }
      if (!cuePhaseLock && skipAt < 0 && norm >= 0.57) {
        cuePhaseLock = true;
        sound.phaseLockImpact();
      }

      // Live Antigravity telemetry counter (1.000g -> 0.000g Zero-G Lock)
      const gFactor = Math.max(0, 1 - easeInOutCubic(clamp01((norm - 0.12) / 0.45)));
      gvecEl.textContent = gFactor <= 0.002 ? "G: 0.000g [ZERO-G]" : `G: ${gFactor.toFixed(3)}g`;

      // Editorial Wordmark reveal (norm 0.68 -> 0.84, after rail has 100% faded out!)
      const wordIn = easeOutQuint(clamp01((norm - 0.68) / 0.16));
      titleEl.style.opacity = wordIn.toFixed(3);
      titleEl.style.transform = `translateX(-50%) translateY(${((1 - wordIn) * 10).toFixed(1)}px)`;
      clockEl.textContent = `${tone.tag} · T+${elapsed.toFixed(2)}s`;

      // ================================================================
      // CANVAS: 4K 3D CHISELED TECTONIC CRYSTAL MONOLITH & ZERO-G FIELD
      // ================================================================
      const W = viewW, H = viewH;
      const c = ctx;
      c.clearRect(0, 0, W, H);

      const cx = W * 0.50;
      const cy = H * 0.455;
      const S = Math.min(W * 0.34, H * 0.37);

      const traceDrawProg = easeOutCubic(clamp01((norm - 0.04) / 0.34));
      const mistIn = easeOutCubic(clamp01((norm - 0.05) / 0.32));
      const lockPulse = Math.exp(-Math.pow((norm - 0.585) / 0.065, 2));
      const bloom = Math.sin(clamp01((norm - 0.52) / 0.36) * Math.PI) * 0.88 + lockPulse * 0.32;
      const seamBreath = 0.22 + 0.13 * Math.sin(elapsed * 1.45) + bloom * 0.26;
      const gl = 1 + bloom * 0.38;

      // Diagonal optical specular light plane sweeping across crystal facets during phase-lock
      const sweepActive = norm > 0.38 && norm < 0.86;
      const sweepPos = -1.25 + clamp01((norm - 0.38) / 0.42) * 2.55;

      const camParX = Math.sin(elapsed * 0.65) * 0.16 + mouseCurX * 0.34;
      const camParY = Math.cos(elapsed * 0.52) * 0.12 + mouseCurY * 0.26;
      const pXY = (lx, ly, lz = 0) => ({
        x: cx + lx * S + camParX * (lz * S * 0.42),
        y: cy + ly * S + camParY * (lz * S * 0.32),
      });

      // 0. Deep-Space Zero-G Vertical Antigravity Lift Filaments
      if (norm > 0.06) {
        const fluxIn = easeOutCubic(clamp01((norm - 0.06) / 0.30));
        c.save();
        c.lineWidth = 0.45;
        const boostLift = 1 + lockPulse * 0.8;
        for (let i = 0; i < mono.fluxLines.length; i++) {
          const fl = mono.fluxLines[i];
          const cyc = ((fl.yOff - elapsed * fl.spd * speedScale * boostLift) % 2.4 + 2.4) % 2.4 - 1.2;
          const pTop = pXY(fl.x, cyc - fl.len * 0.5, fl.z);
          const pBot = pXY(fl.x, cyc + fl.len * 0.5, fl.z);
          const edgeEnv = Math.sin(clamp01((cyc + 1.2) / 2.4) * Math.PI);
          const alpha = fl.a * fluxIn * edgeEnv * (1 + bloom * 0.45);
          if (alpha < 0.008) continue;
          const fg = c.createLinearGradient(pTop.x, pTop.y, pBot.x, pBot.y);
          const col = themeCol(cyc, 0.35);
          fg.addColorStop(0, rgbaStr(tone.pearl, alpha));
          fg.addColorStop(0.45, rgbaStr(col, alpha * 0.65));
          fg.addColorStop(1, rgbaStr(col, 0));
          c.strokeStyle = fg;
          c.beginPath();
          c.moveTo(pTop.x, pTop.y);
          c.lineTo(pBot.x, pBot.y);
          c.stroke();
        }
        c.restore();
      }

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
            scr.push(pXY(T.pts[k][0], T.pts[k][1], T.z));
          }
          const pStart = scr[0], pEnd = scr[scr.length - 1];
          const colA = themeCol(T.pts[0][1], isBack ? 0.14 : 0.48);
          const colB = themeCol(T.pts[T.pts.length - 1][1], isBack ? 0.14 : 0.48);
          const g = c.createLinearGradient(pStart.x, pStart.y, pEnd.x, pEnd.y);
          g.addColorStop(0, rgbaStr(colA, 0));
          g.addColorStop(0.14, rgbaStr(colA, Math.min(0.95, T.a * gl)));
          g.addColorStop(0.86, rgbaStr(colB, Math.min(0.95, T.a * gl)));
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
            gt.addColorStop(0.20, rgbaStr(colA, T.a * 0.46 * gl));
            gt.addColorStop(0.80, rgbaStr(colB, T.a * 0.46 * gl));
            gt.addColorStop(1, rgbaStr(colB, 0));
            strokePartial(ox, 0.44, gt);
          }

          // Watchmaking calibration hash-ticks along the central fault spine
          if (T.ticks && localProg > 0.62 && scr.length >= 6) {
            c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.82, 0.34 * gl * clamp01((localProg - 0.62) * 3)));
            c.lineWidth = 0.50;
            c.beginPath();
            const a = scr[4], b = scr[5];
            for (let tk = 1; tk <= 10; tk++) {
              const ty = a.y + ((b.y - a.y) * tk) / 11;
              const tl = tk === 5 ? 6.0 : tk % 2 === 0 ? 3.4 : 2.1;
              c.moveTo(a.x + 2.5, ty);
              c.lineTo(a.x + 2.5 + tl, ty);
            }
            c.stroke();
          }

          // Crisp hollow rotated micro-diamond node (`◇`) + inner core dot at 45deg junction
          if (T.diamondIdx > 0 && T.diamondIdx < scr.length && maxDist >= T.segLens[T.diamondIdx]) {
            const jPt = scr[T.diamondIdx];
            const dR = Math.max(2.7, S * 0.0125);
            c.save();
            c.fillStyle = tone.bg1;
            c.strokeStyle = rgbaStr(themeCol(T.pts[T.diamondIdx][1], 0.65), Math.min(0.96, 0.76 * gl));
            c.lineWidth = 0.78;
            c.beginPath();
            c.moveTo(jPt.x, jPt.y - dR);
            c.lineTo(jPt.x + dR, jPt.y);
            c.lineTo(jPt.x, jPt.y + dR);
            c.lineTo(jPt.x - dR, jPt.y);
            c.closePath();
            c.fill();
            c.stroke();
            if (bloom > 0.15) {
              c.fillStyle = rgbaStr(tone.pearl, Math.min(0.9, bloom * 0.65));
              c.fillRect(jPt.x - 0.7, jPt.y - 0.7, 1.4, 1.4);
            }
            c.restore();
          }

          // Serene silver-pearl signal gliding smoothly along the 45deg/90deg channel
          if (T.pulse && localProg > 0.45) {
            const ph = (elapsed * T.spd * speedScale + T.phase) % 1;
            const dist0 = Math.max(0, ph * T.total - 0.17);
            const dist1 = Math.min(maxDist, ph * T.total + 0.035);
            if (dist1 > dist0) {
              const fade = Math.sin(ph * Math.PI);
              c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.95, (0.58 + bloom * 0.36) * fade));
              c.lineWidth = T.w + 0.55;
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
        const mistSpan = S * 2.56;
        c.globalAlpha = mistIn * Math.min(1, 0.88 + bloom * 0.12);
        c.drawImage(
          mistCanvas,
          cx - mistSpan * 0.5 + Math.sin(elapsed * 0.3) * 3 - mouseCurX * 4.5,
          cy - mistSpan * 0.5 + Math.cos(elapsed * 0.24) * 2.5 - mouseCurY * 3.5,
          mistSpan,
          mistSpan
        );
        c.restore();
      }

      // 3. Sub-Surface Tectonic Fault Core Glow & Razor Energy Filament
      if (norm > 0.16) {
        const seamIn = easeOutCubic(clamp01((norm - 0.16) / 0.30));
        const rg = c.createRadialGradient(cx - 0.02 * S, cy - 0.04 * S, 0, cx - 0.02 * S, cy - 0.04 * S, 0.64 * S);
        rg.addColorStop(0, rgbaStr(tone.lav, (0.15 + bloom * 0.13) * seamIn));
        rg.addColorStop(0.48, rgbaStr(tone.peri, (0.055 + lockPulse * 0.06) * seamIn));
        rg.addColorStop(1, rgbaStr(tone.peri, 0));
        c.fillStyle = rg;
        c.fillRect(cx - S, cy - S, S * 2, S * 2);

        // Anisotropic sub-surface fault filament inside the central value-inversion canyon
        const fTop = pXY(-0.02 + -0.54 * 0.068, -0.54, 0.01);
        const fBot = pXY(-0.02 + 0.54 * 0.068, 0.54, 0.01);
        const fg = c.createLinearGradient(fTop.x, fTop.y, fBot.x, fBot.y);
        const fAlpha = seamIn * (0.18 + bloom * 0.36 + lockPulse * 0.34);
        fg.addColorStop(0, rgbaStr(tone.peri, 0));
        fg.addColorStop(0.24, rgbaStr(tone.pearl, fAlpha * 0.85));
        fg.addColorStop(0.54, rgbaStr(tone.lav, fAlpha));
        fg.addColorStop(0.82, rgbaStr(tone.sakura, fAlpha * 0.65));
        fg.addColorStop(1, rgbaStr(tone.sakura, 0));
        c.save();
        c.strokeStyle = fg;
        c.lineWidth = Math.max(1.1, S * 0.0055);
        c.beginPath();
        c.moveTo(fTop.x, fTop.y);
        c.lineTo(fBot.x, fBot.y);
        c.stroke();
        c.restore();
      }

      // 4. Hero Antigravity A — 3D Chiseled Extruded Crystal Slabs, Specular Glint Sweep & Micro-Splinters
      const slabStage = clamp01((norm - 0.15) / 0.43);
      if (slabStage > 0.005) {
        c.lineCap = "butt";
        c.lineJoin = "miter";
        for (let i = 0; i < mono.plates.length; i++) {
          const P = mono.plates[i];
          const localT = clamp01((slabStage - P.order * 0.42) / 0.58);
          if (localT <= 0.004) continue;
          const p = easeOutQuint(localT);

          // Subtle upward zero-G buoyancy impulse on micro-splinters right at magnetic lock
          const lockLift = P.isMicro ? -lockPulse * 0.014 : -lockPulse * 0.003;
          const levY = Math.sin(elapsed * 0.58 + P.phase) * P.amp + lockLift;
          const levX = Math.cos(elapsed * 0.44 + P.phase) * P.amp * 0.55;
          const disperse = (1 - p) * (P.isMicro ? 0.36 : 0.23) + seamBreath * 0.025;
          const zShiftX = camParX * (P.z * S * 0.46);
          const zShiftY = camParY * (P.z * S * 0.35);
          const offX = (levX + P.fx * disperse) * S + zShiftX;
          const offY = (levY + P.fy * disperse) * S + zShiftY;
          const rot = P.rot0 * (1 - p);
          const cScreenX = cx + P.cx * S + offX;
          const cScreenY = cy + P.cy * S + offY;
          const cosR = Math.cos(rot), sinR = Math.sin(rot);

          // Oblique studio specular glint intensity on this slab
          let glint = 0;
          if (sweepActive) {
            const proj = P.cx * 0.72 + P.cy * 0.69;
            glint = Math.exp(-Math.pow((proj - sweepPos) / 0.165, 2)) * p;
          }

          const sPts = [];
          let minY = 1e9, maxY = -1e9, minX = 1e9, maxX = -1e9;
          for (let k = 0; k < P.pts.length; k++) {
            const dx = (P.pts[k].x - P.cx) * S;
            const dy = (P.pts[k].y - P.cy) * S;
            const sx = cScreenX + dx * cosR - dy * sinR;
            const sy = cScreenY + dx * sinR + dy * cosR;
            sPts.push(sx, sy);
            if (sx < minX) minX = sx; if (sx > maxX) maxX = sx;
            if (sy < minY) minY = sy; if (sy > maxY) maxY = sy;
          }

          c.save();
          c.globalAlpha = clamp01(p * 1.35);

          const tCol = themeCol(P.cy, 0);
          const hiCol = themeCol(P.cy, 0.58);
          const nPts = P.pts.length;

          // 4a. 3D Chiseled Side-Wall Extrusion Depth inside fracture gaps (gives genuine carved-monolith thickness!)
          if (!P.isMicro && p > 0.25) {
            const extPx = P.depthThick * S * (0.65 + 0.35 * p);
            // Perspective + away-from-key-light extrusion vector
            const exX = extPx * (0.46 - P.cx * 0.28 - mouseCurX * 0.14);
            const exY = extPx * (0.74 - P.cy * 0.18 - mouseCurY * 0.12);
            for (let k = 0; k < nPts; k++) {
              const x1 = sPts[k * 2], y1 = sPts[k * 2 + 1];
              const nk = (k + 1) % nPts;
              const x2 = sPts[nk * 2], y2 = sPts[nk * 2 + 1];
              const edx = x2 - x1, edy = y2 - y1;
              const el = Math.hypot(edx, edy) || 1;
              const nx = edy / el, ny = -edx / el;
              // Draw visible side-cliff quads facing toward the extrusion direction
              const facing = nx * exX + ny * exY;
              if (facing > 0.05) {
                const cliffCol = P.isLit
                  ? lerpRgb(tone.cliffDark, tone.cliffLit, clamp01(0.32 + glint * 0.45))
                  : tone.cliffDark;
                c.fillStyle = rgbaStr(cliffCol, P.isLit ? 0.68 : 0.84);
                c.beginPath();
                c.moveTo(x1, y1);
                c.lineTo(x2, y2);
                c.lineTo(x2 + exX, y2 + exY);
                c.lineTo(x1 + exX, y1 + exY);
                c.closePath();
                c.fill();
              }
            }
          }

          // 4b. Top Cut-Crystal Slab Face Fill
          c.beginPath();
          for (let k = 0; k < nPts; k++) {
            if (k === 0) c.moveTo(sPts[0], sPts[1]);
            else c.lineTo(sPts[k * 2], sPts[k * 2 + 1]);
          }
          c.closePath();

          if (P.isLit) {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            g.addColorStop(0, rgbaStr(hiCol, Math.min(0.84, (P.bright * 1.40 + bloom * 0.15 + glint * 0.26) * gl)));
            g.addColorStop(0.55, rgbaStr(tCol, Math.min(0.72, (P.bright * 0.72 + bloom * 0.10 + glint * 0.16) * gl)));
            g.addColorStop(1, rgbaStr(tone.slate, P.bright * 0.26 + glint * 0.08));
            c.fillStyle = g;
            c.fill();
          } else {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            const darkSheen = glint > 0.02 ? lerpRgb(tone.obsA, tone.cliffLit, glint * 0.42) : tone.obsA;
            g.addColorStop(0, rgbaStr(darkSheen, Math.min(0.92, P.bright + glint * 0.10)));
            g.addColorStop(1, rgbaStr(tone.obsB, Math.min(0.93, P.bright + 0.19)));
            c.fillStyle = g;
            c.fill();
          }

          // 4c. Selective Clipped 45deg Micro-Engraved Louver / Hatching inside prominent slabs
          if (P.hasHatch && p > 0.45) {
            c.save();
            c.clip();
            const hatchAlpha = (P.louverDense ? 0.21 : P.isLit ? 0.165 : 0.14) * gl + glint * 0.16;
            c.strokeStyle = rgbaStr(hiCol, Math.min(0.58, hatchAlpha));
            c.lineWidth = Math.max(0.45, S * (P.louverDense ? 0.0022 : 0.0019));
            c.beginPath();
            const span = Math.max(maxX - minX, maxY - minY) + 14;
            const step = Math.max(2.6, S * (P.louverDense ? 0.0105 : 0.0135));
            for (let d = -span; d <= span; d += step) {
              c.moveTo(minX + d, maxY + 4);
              c.lineTo(minX + d + span, maxY + 4 - span);
            }
            c.stroke();
            c.restore();
          }

          // 4d. Whisper-thin full base rim
          c.beginPath();
          for (let k = 0; k < sPts.length; k += 2) {
            if (k === 0) c.moveTo(sPts[k], sPts[k + 1]);
            else c.lineTo(sPts[k], sPts[k + 1]);
          }
          c.closePath();
          c.lineWidth = P.isMicro ? 0.40 : Math.max(0.46, S * 0.0020);
          c.strokeStyle = rgbaStr(tCol, Math.min(0.75, (P.isLit ? 0.30 : 0.25) * gl + glint * 0.22));
          c.stroke();

          // 4e. Directional Upper-Left Key-Lit Pearl Specular Bevel Highlight + Vertex Spark Glint
          if (!P.isMicro) {
            c.lineWidth = Math.max(0.80, S * (0.0033 + glint * 0.0012));
            c.strokeStyle = rgbaStr(
              tone.pearl,
              Math.min(0.98, ((P.isLit ? 0.60 : 0.42) + bloom * 0.22 + glint * 0.36) * gl)
            );
            let bestVx = 0, bestVy = 0, hasLitEdge = false;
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
                if (!hasLitEdge || y1 < bestVy) {
                  hasLitEdge = true;
                  bestVx = x1;
                  bestVy = y1;
                }
              }
            }
            c.stroke();

            // Subtle optical star-glint on top cut-quartz vertex when specular sweep crosses
            if (hasLitEdge && glint > 0.52 && P.area > 0.009) {
              const gA = (glint - 0.52) * 1.45;
              const arm = Math.max(3.5, S * 0.018) * gA;
              c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.85, gA));
              c.lineWidth = 0.65;
              c.beginPath();
              c.moveTo(bestVx - arm, bestVy);
              c.lineTo(bestVx + arm, bestVy);
              c.moveTo(bestVx, bestVy - arm);
              c.lineTo(bestVx, bestVy + arm);
              c.stroke();
            }
          }

          // 4f. Recessed inset terrace hairline frame on larger sculptural slabs
          if (P.insetPts && p > 0.58) {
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
            c.lineWidth = Math.max(0.42, S * 0.00175);
            c.strokeStyle = rgbaStr(hiCol, Math.min(0.65, (P.isLit ? 0.24 : 0.18) * gl + glint * 0.18));
            c.stroke();
          }

          c.restore();
        }
      }

      // 5. Foreground Laser-Fine 45deg/90deg Architectural Traces + Diamond Nodes
      drawTraces(false);

      // 6. Dual-DOF Upward-Drifting Antigravity Graviton Motes (Micro-Diamonds + Soft Bokeh Dust)
      if (norm > 0.12) {
        const dustIn = easeOutCubic(clamp01((norm - 0.12) / 0.25));
        c.save();
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < mono.dust.length; i++) {
          const m = mono.dust[i];
          const mx = m.x + m.vx * elapsed;
          let my = m.y + m.vy * elapsed * speedScale - lockPulse * 0.012;
          my = ((((my + 1.18) % 2.36) + 2.36) % 2.36) - 1.18;
          const pt = pXY(mx, my, m.z);
          const tw = 0.45 + 0.55 * Math.sin(elapsed * 2.2 + m.tw);
          const edgeFade = Math.sin(clamp01((my + 1.18) / 2.36) * Math.PI);
          const a = (0.28 + bloom * 0.22) * tw * edgeFade * dustIn;
          if (a < 0.015) continue;
          const col = themeCol(my, m.isDiamond ? 0.65 : 0.42);
          c.fillStyle = rgbaStr(col, a);
          if (m.isDiamond) {
            const r = m.r;
            c.beginPath();
            c.moveTo(pt.x, pt.y - r);
            c.lineTo(pt.x + r * 0.78, pt.y);
            c.lineTo(pt.x, pt.y + r);
            c.lineTo(pt.x - r * 0.78, pt.y);
            c.closePath();
            c.fill();
          } else {
            c.fillRect(pt.x - m.r * 0.5, pt.y - m.r * 0.5, m.r, m.r);
          }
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
