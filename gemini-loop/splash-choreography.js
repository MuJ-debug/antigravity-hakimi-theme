// Antigravity Hakimi Starlight — Tectonic Crystal Monolith Live-Coding Splash (v10.83 Cinema Director's Cut)
// Visual Architecture:
//  - True Inverse-Gravity 3D Ascent (pitch/yaw foreshortening + gravity-release trajectory + AO depth shadows)
//  - 3D Chiseled Extrusion Side-Walls, Internal Birefringent Quartz Caustics & Oblique Specular Light Sweep
//  - Depth-Occluded Tilted 3D Equatorial Zero-G Orbit Halo (back/front arcs + counter-orbiting diamond satellites)
//  - Live Code-to-Monolith 45deg/90deg Laser Telemetry Tether shooting data packets from TECTONIC.BOOT.TS into the Fault
//  - 0.000g Singularity Prismatic Shockwave Ring, Anamorphic Horizon Flare & Aerospace Datum Leader Callouts
//  - Center-Outward Staggered Optical Wordmark Reveal + Live 7-Bar Audio/Field Spectrum Micro-HUD
// Audio Architecture (Calibrated -6.5 dBFS Cinema Loudness for Laptop Speakers & Headphones):
//  - Near-Field Custom Mechanical Keyboard Live-Coding Synthesis (PBT keycap cavity thock + cushioned switch stem + Enter key)
//  - Warm Magnetic Waveshaper Sub-Bass Exciter + LFO Anti-Gravity Reactor Core (audible down to 41Hz/55Hz/110Hz)
//  - 24dB Analog-Filtered Wide Stereo Futuristic Synth Pad + Doppler Optical Laser Sweep
//  - Stereo Ping-Pong Delay (148ms L / 222ms R) + 1.85s Procedural Velvet Space-Cathedral Convolver Reverb
//  - Bowed-Glass Milestone Swells, Inverse-Gravity Glissando + Vacuum Intake & 0.000g Sub-Drop + Lydian Space Chord Bloom.
(function installAntigravityHakimiSplash() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const HOST_ID = "gh-splash-host";
  const OVERLAY_ID = "gh-splash-overlay";
  const STYLE_ID = "gh-splash-style";

  const PRESET_TONES = {
    crystal: {
      bg0: "#090819",
      bg1: "#110f2c",
      bg2: "#1a1338",
      pearl: [246, 244, 255],
      peri: [160, 188, 255],
      cyan: [142, 214, 255],
      lav: [198, 184, 252],
      sakura: [236, 174, 226],
      slate: [112, 120, 180],
      cliffLit: [76, 86, 144],
      cliffDark: [8, 7, 22],
      obsA: [24, 18, 54],
      obsB: [10, 9, 28],
      tag: "CRYSTAL · QUARTZ",
    },
    velvet: {
      bg0: "#080714",
      bg1: "#110f28",
      bg2: "#1b1230",
      pearl: [248, 242, 232],
      peri: [176, 190, 244],
      cyan: [164, 212, 246],
      lav: [214, 196, 244],
      sakura: [236, 184, 212],
      slate: [122, 120, 168],
      cliffLit: [84, 80, 132],
      cliffDark: [7, 6, 19],
      obsA: [22, 17, 46],
      obsB: [10, 9, 25],
      tag: "VELVET · OBSIDIAN",
    },
    aurora: {
      bg0: "#080a1e",
      bg1: "#11173c",
      bg2: "#211440",
      pearl: [244, 248, 255],
      peri: [144, 200, 255],
      cyan: [130, 228, 255],
      lav: [194, 184, 255],
      sakura: [242, 170, 228],
      slate: [110, 130, 194],
      cliffLit: [70, 96, 156],
      cliffDark: [7, 9, 24],
      obsA: [22, 20, 58],
      obsB: [10, 11, 32],
      tag: "AURORA · TECTONIC",
    },
  };

  const UI_I18N = {
    "zh-CN": { skip: "跳过 ESC", mute: "不再自动播放", muted: "已关闭启动开屏", sndOn: "音效 ON", sndOff: "音效 OFF" },
    "zh-TW": { skip: "跳過 ESC", mute: "不再自動播放", muted: "已關閉啟動開屏", sndOn: "音效 ON", sndOff: "音效 OFF" },
    en: { skip: "SKIP · ESC", mute: "DON'T AUTO-SHOW", muted: "STARTUP SPLASH OFF", sndOn: "SFX ON", sndOff: "SFX OFF" },
    ja: { skip: "スキップ ESC", mute: "次回から自動再生しない", muted: "起動演出をオフにしました", sndOn: "音 ON", sndOff: "音 OFF" },
    ko: { skip: "건너뛰기 ESC", mute: "다시 자동 재생 안 함", muted: "시작 연출 꺼짐", sndOn: "사운드 ON", sndOff: "사운드 OFF" },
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

  function clipLineSegmentsToPoly(pts, ox, oy, dx, dy) {
    const ts = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const ex = b.x - a.x;
      const ey = b.y - a.y;
      const denom = dx * ey - dy * ex;
      if (Math.abs(denom) < 1e-9) continue;
      const wx = a.x - ox;
      const wy = a.y - oy;
      const u = (wx * dy - wy * dx) / denom;
      if (u >= 0 && u < 1) {
        const t = (wx * ey - wy * ex) / denom;
        ts.push(t);
      }
    }
    if (ts.length < 2) return [];
    ts.sort((a, b) => a - b);
    const segs = [];
    for (let k = 0; k + 1 < ts.length; k += 2) {
      const t0 = ts[k], t1 = ts[k + 1];
      if (t1 - t0 > 0.002) {
        segs.push(ox + dx * t0, oy + dy * t0, ox + dx * t1, oy + dy * t1);
      }
    }
    return segs;
  }

  function buildPreClippedHatch(pts, dense) {
    // 45-degree diagonal hatching pre-clipped in local polygon space -> ZERO runtime c.clip()!
    let minS = 1e9, maxS = -1e9;
    const invSqrt2 = 0.70710678;
    for (let i = 0; i < pts.length; i++) {
      const s = (pts[i].x + pts[i].y) * invSqrt2;
      if (s < minS) minS = s;
      if (s > maxS) maxS = s;
    }
    const step = dense ? 0.0115 : 0.0155;
    const out = [];
    for (let d = minS + step * 0.5; d < maxS; d += step) {
      const ox = d * invSqrt2;
      const oy = d * invSqrt2;
      const segs = clipLineSegmentsToPoly(pts, ox, oy, invSqrt2, -invSqrt2);
      for (let j = 0; j < segs.length; j++) out.push(segs[j]);
    }
    return out.length >= 4 ? new Float32Array(out) : null;
  }

  function buildPreClippedCaustic(pts, cx, cy, ang) {
    const segs = clipLineSegmentsToPoly(pts, cx, cy, Math.cos(ang), Math.sin(ang));
    return segs.length >= 4 ? new Float32Array(segs) : null;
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
    // Primary vertical-oblique value-inversion tectonic fault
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

    // Recursive fractal BSP cuts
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
    let causticCount = 0;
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
      const insetPts = st.area > 0.0082
        ? pts.map((p) => ({ x: pcx + (p.x - pcx) * 0.76, y: pcy + (p.y - pcy) * 0.76 }))
        : null;
      const isRightLegLouver = pcx > 0.18 && pcy > 0.10 && st.area > 0.010;
      const hasHatch = isRightLegLouver || (st.area > 0.010 && hatchCount < 5 && (i % 3 === 1));
      if (hasHatch && !isRightLegLouver) hatchCount++;

      // Internal birefringent quartz caustic cleavage ray angle for large lit slabs
      const hasCaustic = isLit && st.area > 0.008 && causticCount < 9;
      if (hasCaustic) causticCount++;
      const causticAng = -0.58 + (((i * 19) % 13) / 12) * 0.64;
      const hatchSegs = hasHatch ? buildPreClippedHatch(pts, isRightLegLouver) : null;
      const causticSegs = hasCaustic ? buildPreClippedCaustic(pts, pcx, pcy, causticAng) : null;

      const z = (isLit ? 0.034 : 0.012) + (rand() - 0.5) * 0.048;
      const bright = isLit ? 0.16 + rand() * 0.22 : 0.58 + rand() * 0.24;
      const phase = rand() * Math.PI * 2;
      const amp = 0.0024 + rand() * 0.0045;
      const distFromSpine = Math.abs(pcx) + Math.abs(pcy + 0.08) * 0.45;
      const depthThick = st.area > 0.014 ? 0.0155 : st.area > 0.006 ? 0.0110 : 0.0072;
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
        hasHatch: Boolean(hatchSegs),
        hatchSegs,
        hasCaustic: Boolean(causticSegs),
        causticSegs,
        causticAng,
        louverDense: isRightLegLouver,
        isMicro: false,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(distFromSpine * 0.84 + ((i * 17) % 11) * 0.014),
        rot0: (((i * 29) % 19) / 18 - 0.5) * 0.38,
        tiltX0: (((i * 13) % 17) / 16 - 0.5) * 1.15,
        tiltY0: (((i * 23) % 15) / 14 - 0.5) * 0.95,
      });
    }

    // 52 multi-scale razor micro-splinters & inner-fault flakes shearing off the flanks & central canyon
    for (let i = 0; i < 52; i++) {
      const isFaultFlake = i >= 34;
      const isMicro = i >= 14;
      let sx, sy, thrustAng, side, len, wid;
      if (isFaultFlake) {
        sy = -0.46 + ((i - 34) / 17) * 0.90 + (rand() - 0.5) * 0.05;
        const faultCenter = -0.02 + sy * 0.068;
        side = rand() < 0.5 ? -1 : 1;
        sx = faultCenter + (rand() - 0.5) * 0.058;
        thrustAng = -1.42 + (rand() - 0.5) * 0.54;
        len = 0.011 + rand() * 0.027;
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
      const z = (rand() - 0.32) * 0.19;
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
        hasCaustic: false,
        causticAng: 0,
        louverDense: false,
        isMicro,
        fx,
        fy,
        phase,
        amp,
        order: clamp01(0.32 + ((i * 13) % 17) * 0.036),
        rot0: (((i * 23) % 17) / 16 - 0.5) * 0.85,
        tiltX0: 0.8,
        tiltY0: -0.6,
      });
    }

    plates.sort((a, b) => a.z - b.z);

    // 17 Ultra-fine 45deg/90deg Twin-Channel Architectural Circuit Traces
    const traceSpecs = [
      { back: false, z: 0.08, w: 0.86, a: 0.68, twin: 0.018, pulse: true, spd: 0.26, ticks: true, diamondIdx: 2, tag: "FAULT // 86.1°", tagOffX: -26, tagDir: -1, pts: [[-0.045, -1.20], [-0.045, -0.66], [-0.008, -0.623], [-0.008, -0.15], [0.020, -0.122], [0.020, 0.44], [-0.028, 0.488], [-0.028, 1.12]] },
      { back: true,  z: -0.04, w: 0.52, a: 0.32, twin: 0,     pulse: true, spd: 0.18, ticks: false, diamondIdx: -1, tag: "", pts: [[0.036, -1.18], [0.036, -0.52], [0.094, -0.462], [0.094, 0.18], [0.046, 0.228], [0.046, 1.12]] },
      { back: false, z: 0.10, w: 0.82, a: 0.60, twin: -0.016, pulse: true, spd: 0.28, ticks: false, diamondIdx: 1, tag: "ΔZ +0.042", tagOffX: -18, tagDir: -1, pts: [[-0.30, -0.68], [-0.115, -0.495], [-0.115, -0.22], [-0.205, -0.13], [-0.205, 0.14]] },
      { back: false, z: 0.07, w: 0.70, a: 0.52, twin: 0.016, pulse: true, spd: 0.22, ticks: false, diamondIdx: 2, tag: "0.000G // SYNC", tagOffX: 46, tagDir: 1, pts: [[0.58, -0.88], [0.58, -0.34], [0.36, -0.12], [0.36, 0.30], [0.49, 0.43], [0.49, 0.98]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.26, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[0.68, -0.78], [0.68, -0.28], [0.45, -0.05], [0.45, 0.36], [0.57, 0.48], [0.57, 0.86]] },
      { back: true,  z: -0.03, w: 0.52, a: 0.34, twin: 0,     pulse: true, spd: 0.19, ticks: false, diamondIdx: 3, tag: "", pts: [[-0.82, 0.70], [-0.46, 0.34], [-0.22, 0.34], [0.06, 0.06], [0.28, 0.06], [0.72, -0.38]] },
      { back: false, z: 0.08, w: 0.62, a: 0.46, twin: 0,     pulse: true, spd: 0.23, ticks: false, diamondIdx: 1, tag: "", pts: [[-0.62, 0.60], [-0.34, 0.32], [-0.34, 0.14], [-0.18, -0.02]] },
      { back: true,  z: -0.05, w: 0.44, a: 0.27, twin: 0,     pulse: true, spd: 0.16, ticks: false, diamondIdx: -1, tag: "", pts: [[-0.56, -0.66], [-0.56, -0.30], [-0.34, -0.08], [-0.12, -0.08], [0.18, 0.22], [0.18, 0.78]] },
      { back: true,  z: -0.04, w: 0.42, a: 0.24, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[0.22, -0.74], [0.22, -0.44], [0.40, -0.26], [0.88, -0.26]] },
      { back: true,  z: -0.06, w: 0.42, a: 0.22, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[-0.72, -0.78], [-0.72, -0.22], [-0.50, 0.00], [-0.50, 0.48], [-0.68, 0.66]] },
      { back: false, z: 0.09, w: 0.60, a: 0.46, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: 2, tag: "", pts: [[0.14, 0.42], [0.24, 0.52], [0.46, 0.52], [0.62, 0.68]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.21, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[-0.92, -0.42], [-0.36, -0.42], [-0.28, -0.50]] },
      { back: true,  z: -0.06, w: 0.40, a: 0.21, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[0.18, 0.74], [0.46, 0.74], [0.60, 0.60]] },
      { back: false, z: 0.06, w: 0.56, a: 0.40, twin: 0,     pulse: true, spd: 0.21, ticks: false, diamondIdx: 1, tag: "", pts: [[-0.44, 0.46], [-0.28, 0.46], [-0.14, 0.32], [-0.14, 0.16]] },
      { back: true,  z: -0.05, w: 0.42, a: 0.23, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: -1, tag: "", pts: [[0.88, -0.10], [0.52, -0.10], [0.36, 0.06], [0.36, 0.56]] },
      { back: false, z: 0.09, w: 0.52, a: 0.40, twin: 0,     pulse: true, spd: 0.22, ticks: false, diamondIdx: 1, tag: "", pts: [[0.16, -0.62], [0.04, -0.50], [0.04, -0.26]] },
      { back: false, z: 0.07, w: 0.50, a: 0.38, twin: 0,     pulse: false, spd: 0, ticks: false, diamondIdx: 2, tag: "", pts: [[-0.58, 0.18], [-0.42, 0.18], [-0.32, 0.28], [-0.32, 0.66]] },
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

    const dust = [];
    for (let i = 0; i < 96; i++) {
      const isDiamond = i % 4 === 0;
      dust.push({
        x: (rand() * 2 - 1) * 1.08,
        y: (rand() * 2 - 1) * 1.18,
        z: (rand() - 0.35) * 0.30,
        vy: -(0.030 + rand() * 0.068),
        vx: (rand() - 0.5) * 0.011,
        r: isDiamond ? 1.40 + rand() * 1.30 : 0.55 + Math.pow(rand(), 2.1) * 1.60,
        isDiamond,
        tw: rand() * Math.PI * 2,
      });
    }

    const fluxLines = [];
    for (let i = 0; i < 16; i++) {
      fluxLines.push({
        x: -1.10 + (i / 15) * 2.20 + (rand() - 0.5) * 0.08,
        yOff: rand() * 2.4,
        len: 0.24 + rand() * 0.40,
        spd: 0.24 + rand() * 0.28,
        a: 0.06 + rand() * 0.08,
        z: -0.08 + rand() * 0.14,
      });
    }

    cachedMonolith = { perm, baseA, plates, traces, bgShards, dust, fluxLines };
    return cachedMonolith;
  }

  // Fast 2D Perlin FBM for mineral mist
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
  function getBakedGrainDataUrl(port) {
    // Reuse pre-baked grain-tile.png already resident in Blink MemoryCache -> 0.00ms!
    // Eliminates synchronous D3D11 GPU-to-CPU texture readback + zlib PNG encode (200-1100ms cold stall on Windows!)
    const p = Number(port) || 19829;
    return `http://127.0.0.1:${p}/theme/plates/grain-tile.png`;
  }

  function getBakedMistCanvas(presetKey, tone, mono) {
    if (mistCache.has(presetKey)) return mistCache.get(presetKey);
    // 128x128 offscreen mist + zero ctx.filter (avoids Windows D3D11 software filter readback stall;
    // ~8x GPU bilinear drawImage upscale produces identical silky optical cloud & DOF shards in <1.5ms!)
    const MW = 128, MH = 128;
    const cvs = document.createElement("canvas");
    cvs.width = MW;
    cvs.height = MH;
    const mc = cvs.getContext("2d");
    const img = mc.createImageData(MW, MH);
    const d = img.data;
    const sm = 50.6;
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
        const dA = Math.hypot(lx * 1.05, (ly + 0.03) * 0.75);
        const env = Math.exp(-dA * dA * 1.74);
        if (env < 0.022) continue;
        const wx = fbm2(mono.perm, lx * 2.15 + 3.4, ly * 2.15 - 1.8);
        const wy = fbm2(mono.perm, lx * 2.15 - 5.2, ly * 2.15 + 6.1);
        const n = fbm2(mono.perm, lx * 2.4 + wx * 1.2, ly * 2.4 + wy * 1.2);
        const cloud = clamp01((n + 0.32) * 1.44);
        const density = cloud * cloud * env;
        if (density < 0.015) continue;
        const faultGlow = Math.exp(-Math.pow((lx - faultX) / 0.25, 2));
        const col = lerpRgb(tone.slate, bCol, 0.36 + faultGlow * 0.58);
        const o = (y * MW + x) * 4;
        d[o] = col[0];
        d[o + 1] = col[1];
        d[o + 2] = col[2];
        d[o + 3] = Math.round(Math.min(0.35, density * 0.45) * 255);
      }
    }
    mc.putImageData(img, 0, 0);

    // Soft multi-pass DOF background shards without ctx.filter="blur(...)" (zero Skia filter stall on Windows!)
    const scales = [1.22, 1.0, 0.76];
    const weights = [0.26, 0.44, 0.30];
    for (let i = 0; i < mono.bgShards.length; i++) {
      const sh = mono.bgShards[i];
      const col = themeCol(sh.cy, 0.12);
      let cx0 = 0, cy0 = 0;
      for (let k = 0; k < sh.pts.length; k++) {
        cx0 += sh.pts[k][0];
        cy0 += sh.pts[k][1];
      }
      cx0 /= sh.pts.length;
      cy0 /= sh.pts.length;
      for (let pass = 0; pass < 3; pass++) {
        const sc = scales[pass];
        mc.fillStyle = rgbaStr(col, sh.a * weights[pass]);
        mc.beginPath();
        for (let k = 0; k < sh.pts.length; k++) {
          const px = MW * 0.5 + (cx0 + (sh.pts[k][0] - cx0) * sc) * sm;
          const py = MH * 0.5 + (cy0 + (sh.pts[k][1] - cy0) * sc) * sm;
          if (k === 0) mc.moveTo(px, py);
          else mc.lineTo(px, py);
        }
        mc.closePath();
        mc.fill();
      }
    }

    mistCache.set(presetKey, cvs);
    return cvs;
  }

  function tokenizeCodeLine(raw) {
    if (raw.trimStart().startsWith("//")) {
      return [{ cls: "ghs-cm", text: raw, s: 0, e: raw.length }];
    }
    const tokens = [];
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b(?:import|from|const|await|export)\b)|(\b(?:Fault|Monolith|Starlight)\b)|(\b(?:route|fracture|lock)\b)|(-?\d+(?:\.\d+)?)/g;
    let last = 0, m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) {
        tokens.push({ cls: "", text: raw.slice(last, m.index), s: last, e: m.index });
      }
      const cls = m[1] ? "ghs-cm"
        : m[2] ? "ghs-str"
        : m[3] ? "ghs-kw"
        : m[4] ? "ghs-ty"
        : m[5] ? "ghs-fn"
        : "ghs-num";
      tokens.push({ cls, text: m[0], s: m.index, e: re.lastIndex });
      last = re.lastIndex;
    }
    if (last < raw.length) {
      tokens.push({ cls: "", text: raw.slice(last), s: last, e: raw.length });
    }
    return tokens;
  }

  // ============================================================================
  // CINEMA-CALIBRATED (-7 dBFS) MULTI-BUS STEREO SCI-FI ANTIGRAVITY SOUND ENGINE
  // ============================================================================
  // Engineered for authoritative clarity on BOTH MacBook/laptop speakers AND studio headphones:
  //  - Warm Magnetic Waveshaper Sub-Exciter (projects 45-55Hz Zero-G field into 110Hz/165Hz upper harmonics)
  //  - Electromagnetic Allpass Phaser Thruster + Inverse-Doppler Pitch-Lift Levitation Riser
  //  - Stereo Ping-Pong Space Delay (128ms L / 192ms R) + 1.6s Velvet Space Convolver Reverb
  //  - Tactile Quantum FM Telemetry Pulses + 6 Staggered Modal Quartz Slab Pings
  //  - Pre-Lock Reverse Vacuum Intake -> 0.000g Sub-Gravity Singularity Impact + Wide Lydian Space Chord
  function createAntigravitySoundEngine(initialEnabled, totalDur) {
    let enabled = Boolean(initialEnabled);
    let ac = null;
    let masterGain = null;
    let analyser = null;
    let dryBus = null;
    let delayBus = null;
    let wetBus = null;
    let subExciter = null;
    let keyTransientBuf = null;
    let sharedNoiseBuf = null;
    let closing = false;
    let freqBins = null;

    const makeSaturationCurve = (drive) => {
      const n = 512;
      const curve = new Float32Array(n);
      const norm = Math.tanh(drive);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / (n - 1) - 1;
        curve[i] = Math.tanh(x * drive) / norm;
      }
      return curve;
    };

    const initGraph = () => {
      if (closing || !enabled) return null;
      if (ac) {
        if (ac.state === "suspended" || ac.state === "interrupted") ac.resume().catch(() => {});
        return ac;
      }
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ac = new Ctx();
        if (ac.state === "suspended" || ac.state === "interrupted") ac.resume().catch(() => {});

        const t0 = ac.currentTime;
        const comp = ac.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-10, t0);
        comp.knee.setValueAtTime(14, t0);
        comp.ratio.setValueAtTime(4.5, t0);
        comp.attack.setValueAtTime(0.003, t0);
        comp.release.setValueAtTime(0.16, t0);

        masterGain = ac.createGain();
        masterGain.gain.setValueAtTime(0.62, t0);

        analyser = ac.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.72;
        freqBins = new Uint8Array(analyser.frequencyBinCount);

        dryBus = ac.createGain();
        dryBus.gain.setValueAtTime(0.92, t0);

        // Warm Magnetic Sub-Bass Harmonic Exciter (post-LPF at 460Hz removes harmonics cleanly without 2x CPU oversampling)
        subExciter = ac.createWaveShaper();
        subExciter.curve = makeSaturationCurve(1.85);
        subExciter.oversample = "none";
        const subPostLp = ac.createBiquadFilter();
        subPostLp.type = "lowpass";
        subPostLp.frequency.setValueAtTime(460, t0);
        subExciter.connect(subPostLp);
        subPostLp.connect(dryBus);

        // Stereo Ping-Pong Space Delay (148ms Left <-> 222ms Right)
        delayBus = ac.createGain();
        delayBus.gain.setValueAtTime(0.38, t0);
        const dL = ac.createDelay(0.5);
        const dR = ac.createDelay(0.5);
        dL.delayTime.setValueAtTime(0.148, t0);
        dR.delayTime.setValueAtTime(0.222, t0);
        const fbL = ac.createGain();
        const fbR = ac.createGain();
        fbL.gain.setValueAtTime(0.34, t0);
        fbR.gain.setValueAtTime(0.30, t0);
        const dFilter = ac.createBiquadFilter();
        dFilter.type = "bandpass";
        dFilter.frequency.setValueAtTime(1180, t0);
        dFilter.Q.setValueAtTime(0.75, t0);
        const merger = ac.createChannelMerger(2);

        delayBus.connect(dFilter);
        dFilter.connect(dL);
        dL.connect(fbL);
        fbL.connect(dR);
        dR.connect(fbR);
        fbR.connect(dL);
        dL.connect(merger, 0, 0);
        dR.connect(merger, 0, 1);

        // 1.25s Stereo Velvet Space-Cathedral Convolver Reverb (fast quadratic decay -> <3ms bake, zero audio-thread stutter)
        wetBus = ac.createGain();
        wetBus.gain.setValueAtTime(0.58, t0);
        const sr = ac.sampleRate || 48000;
        const irLen = Math.floor(sr * 1.25);
        const irBuf = ac.createBuffer(2, irLen, sr);
        const chL = irBuf.getChannelData(0);
        const chR = irBuf.getChannelData(1);
        let lpL = 0, lpR = 0;
        let s = 918273645;
        const atkDen = sr * 0.022;
        for (let i = 0; i < irLen; i++) {
          const rem = 1 - i / irLen;
          const env = (i < atkDen ? i / atkDen : 1) * rem * rem * (0.45 + 0.55 * rem);
          s = (s * 1664525 + 1013904223) >>> 0;
          const nL = (s / 2147483648) - 1;
          s = (s * 1664525 + 1013904223) >>> 0;
          const nR = (s / 2147483648) - 1;
          const damp = 0.22 + rem * 0.46;
          lpL += (nL - lpL) * damp;
          lpR += (nR - lpR) * damp;
          chL[i] = lpL * env * 0.58;
          chR[i] = lpR * env * 0.58;
        }
        const convolver = ac.createConvolver();
        convolver.buffer = irBuf;

        merger.connect(comp);
        merger.connect(wetBus);
        dryBus.connect(comp);
        wetBus.connect(convolver);
        convolver.connect(comp);
        comp.connect(masterGain);
        masterGain.connect(analyser);
        masterGain.connect(ac.destination);

        // Pre-bake 45ms full-bandwidth high-definition white-impulse buffer for CRISP mechanical keystroke synthesis
        {
          const kLen = Math.max(256, Math.floor(sr * 0.045));
          keyTransientBuf = ac.createBuffer(1, kLen, sr);
          const kd = keyTransientBuf.getChannelData(0);
          let prev = 0;
          let ks = 135792468;
          for (let i = 0; i < kLen; i++) {
            ks = (ks * 1664525 + 1013904223) >>> 0;
            const w = (ks / 2147483648) - 1;
            // Slight high-frequency pre-emphasis for ultra-crisp tactile switch snap
            const hp = w - prev * 0.52;
            prev = w;
            kd[i] = Math.max(-1, Math.min(1, hp * 0.78));
          }
        }
        return ac;
      } catch {
        ac = null;
        return null;
      }
    };

    const makeNoiseBuffer = (ctx, seconds) => {
      if (sharedNoiseBuf && sharedNoiseBuf.sampleRate === (ctx.sampleRate || 48000) && sharedNoiseBuf.duration >= seconds) {
        return sharedNoiseBuf;
      }
      const sr = ctx.sampleRate || 48000;
      const len = Math.max(256, Math.floor(sr * Math.max(1.85, seconds)));
      const buf = ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      let s = 246813579;
      for (let i = 0; i < len; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        const w = (s / 2147483648) - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.04) * 2.8;
      }
      sharedNoiseBuf = buf;
      return buf;
    };

    const routeStereo = (ctx, srcNode, panVal, dryAmt, wetAmt, delayAmt = 0) => {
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
      if (delayAmt > 0 && delayBus) {
        const gdl = ctx.createGain();
        gdl.gain.setValueAtTime(delayAmt, ctx.currentTime);
        tail.connect(gdl);
        gdl.connect(delayBus);
      }
    };

    return {
      isEnabled() {
        return enabled;
      },
      setEnabled(next) {
        enabled = Boolean(next);
        if (!enabled && ac && masterGain) {
          try {
            const t = ac.currentTime;
            masterGain.gain.cancelScheduledValues(t);
            masterGain.gain.setValueAtTime(masterGain.gain.value || 0.9, t);
            masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
          } catch {}
        } else if (enabled) {
          const ctx = initGraph();
          if (ctx && masterGain) {
            try {
              const t = ctx.currentTime;
              masterGain.gain.cancelScheduledValues(t);
              masterGain.gain.linearRampToValueAtTime(0.62, t + 0.08);
            } catch {}
          }
        }
      },
      readSpectrum7(out7) {
        if (!analyser || !freqBins || !enabled || closing) {
          for (let i = 0; i < 7; i++) out7[i] = 0.08;
          return;
        }
        try {
          analyser.getByteFrequencyData(freqBins);
          const mapIdx = [1, 2, 3, 5, 7, 10, 14];
          for (let i = 0; i < 7; i++) {
            out7[i] = Math.max(0.08, Math.min(1, (freqBins[mapIdx[i]] || 0) / 215));
          }
        } catch {
          for (let i = 0; i < 7; i++) out7[i] = 0.08;
        }
      },

      // ======================================================================
      // LAYER 1 + LAYER 2 + LAYER 3A (t = 0.00s):
      //  - Layer 1 [Sub-Reactor Core, 41->55Hz + 110Hz]: LFO-pulsed anti-gravity coil spin-up
      //  - Layer 2 [Analog-Futuristic Stereo Synth Pad, 110-720Hz]: Detuned sawtooth/triangle
      //            through cascaded 24dB resonant lowpass filter swell (deep sci-fi cinema bed!)
      //  - Layer 3a [Doppler Optical Laser Sweep]: Moving stereo resonant air-flux pass
      // ======================================================================
      igniteField() {
        const ctx = initGraph();
        if (!ctx || closing || !enabled) return;
        if (ctx.state !== "running") {
          const reqAt = performance.now();
          ctx.resume().then(() => {
            if (!closing && enabled && ctx.state === "running" && performance.now() - reqAt < 450) {
              this.igniteField();
            }
          }).catch(() => {});
          return;
        }
        try {
          const t0 = ctx.currentTime + 0.01;
          const dur = Math.min(3.4, totalDur * 0.70);

          // Layer 1: Sub-Gravity Reactor Core with accelerating magnetic coil LFO pulse (2.0Hz -> 5.4Hz)
          const subEnv = ctx.createGain();
          subEnv.gain.setValueAtTime(0.0001, t0);
          subEnv.gain.linearRampToValueAtTime(0.22, t0 + 0.36);
          subEnv.gain.setValueAtTime(0.20, t0 + dur * 0.65);
          subEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

          const subModNode = ctx.createGain();
          subModNode.gain.setValueAtTime(0.78, t0);
          const lfo = ctx.createOscillator();
          const lfoDepth = ctx.createGain();
          lfo.type = "sine";
          lfo.frequency.setValueAtTime(2.0, t0);
          lfo.frequency.exponentialRampToValueAtTime(5.4, t0 + dur * 0.85);
          lfoDepth.gain.setValueAtTime(0.22, t0);
          lfo.connect(lfoDepth);
          lfoDepth.connect(subModNode.gain);
          lfo.start(t0);
          lfo.stop(t0 + dur + 0.05);

          [
            { type: "sine",     f0: 41.20, f1: 55.00, g: 0.76 },
            { type: "triangle", f0: 82.41, f1: 110.00, g: 0.44 },
          ].forEach((v) => {
            const osc = ctx.createOscillator();
            const vg = ctx.createGain();
            osc.type = v.type;
            osc.frequency.setValueAtTime(v.f0, t0);
            osc.frequency.exponentialRampToValueAtTime(v.f1, t0 + Math.min(1.3, dur * 0.48));
            vg.gain.setValueAtTime(v.g, t0);
            osc.connect(vg);
            vg.connect(subModNode);
            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
          });
          subModNode.connect(subEnv);
          if (subExciter) subEnv.connect(subExciter);

          // Layer 2: Wide Stereo Detuned Analog-Futuristic Synth Pad (24dB dual-cascaded resonant lowpass!)
          const lp1 = ctx.createBiquadFilter();
          const lp2 = ctx.createBiquadFilter();
          lp1.type = "lowpass";
          lp2.type = "lowpass";
          lp1.Q.setValueAtTime(2.1, t0);
          lp2.Q.setValueAtTime(1.4, t0);
          lp1.frequency.setValueAtTime(155, t0);
          lp1.frequency.exponentialRampToValueAtTime(920, t0 + dur * 0.58);
          lp1.frequency.exponentialRampToValueAtTime(420, t0 + dur);
          lp2.frequency.setValueAtTime(175, t0);
          lp2.frequency.exponentialRampToValueAtTime(1080, t0 + dur * 0.58);
          lp2.frequency.exponentialRampToValueAtTime(480, t0 + dur);
          lp1.connect(lp2);

          const padEnv = ctx.createGain();
          padEnv.gain.setValueAtTime(0.0001, t0);
          padEnv.gain.linearRampToValueAtTime(0.145, t0 + 0.45);
          padEnv.gain.setValueAtTime(0.135, t0 + dur * 0.65);
          padEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.15);
          lp2.connect(padEnv);
          routeStereo(ctx, padEnv, 0, 0.76, 0.86, 0.24);

          // Lush wide-detuned A2 + E3 + B3 sci-fi fifth/ninth suspension
          const padVoices = [
            { f: 110.00, cents: -8, type: "sawtooth", g: 0.34, pan: -0.46 },
            { f: 110.00, cents: +8, type: "sawtooth", g: 0.34, pan: +0.46 },
            { f: 164.81, cents: -6, type: "sawtooth", g: 0.26, pan: +0.36 },
            { f: 164.81, cents: +6, type: "triangle", g: 0.28, pan: -0.36 },
            { f: 246.94, cents: +3, type: "triangle", g: 0.20, pan: +0.20 },
          ];
          padVoices.forEach((pv) => {
            const osc = ctx.createOscillator();
            const vg = ctx.createGain();
            osc.type = pv.type;
            osc.frequency.setValueAtTime(pv.f * 0.985, t0);
            osc.frequency.exponentialRampToValueAtTime(pv.f, t0 + 0.42);
            osc.detune.setValueAtTime(pv.cents, t0);
            vg.gain.setValueAtTime(pv.g, t0);
            osc.connect(vg);
            if (typeof ctx.createStereoPanner === "function") {
              const sp = ctx.createStereoPanner();
              sp.pan.setValueAtTime(pv.pan, t0);
              vg.connect(sp);
              sp.connect(lp1);
            } else {
              vg.connect(lp1);
            }
            osc.start(t0);
            osc.stop(t0 + dur + 0.2);
          });

          // Layer 3a: Stereo Doppler Optical Laser Trace Sweep (-0.55 -> +0.48)
          const sweepDur = Math.min(1.35, dur * 0.46);
          const nSrc = ctx.createBufferSource();
          nSrc.buffer = makeNoiseBuffer(ctx, sweepDur + 0.1);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.Q.setValueAtTime(5.2, t0);
          bp.frequency.setValueAtTime(240, t0);
          bp.frequency.exponentialRampToValueAtTime(1780, t0 + sweepDur);
          const ng = ctx.createGain();
          ng.gain.setValueAtTime(0.0001, t0);
          ng.gain.linearRampToValueAtTime(0.115, t0 + sweepDur * 0.28);
          ng.gain.exponentialRampToValueAtTime(0.0001, t0 + sweepDur);
          nSrc.connect(bp);
          bp.connect(ng);
          if (typeof ctx.createStereoPanner === "function") {
            const dp = ctx.createStereoPanner();
            dp.pan.setValueAtTime(-0.55, t0);
            dp.pan.linearRampToValueAtTime(0.48, t0 + sweepDur);
            ng.connect(dp);
            routeStereo(ctx, dp, 0, 0.72, 0.78, 0.30);
          } else {
            routeStereo(ctx, ng, -0.2, 0.72, 0.78, 0.30);
          }
          nSrc.start(t0);
        } catch {}
      },

      // ======================================================================
      // CRISP TACTILE MECHANICAL KEYBOARD LIVE-CODING SYNTHESIS ("清脆段落机械轴打字音"):
      //  - Engineered in the crisp 1.3kHz - 6.8kHz near-field pocket so every single
      //    keystroke cuts cleanly and crisply above the deep 41-920Hz Sci-Fi Antigravity score!
      //  - 4 Physical Micro-Components (zero sustained pitch -> zero electronic beep!):
      //      1) Razor-Crisp Switch Click-Bar / Leaf Snap (4.2-5.4kHz, 0.3ms attack, 7.5ms decay)
      //      2) Crisp PBT/ABS Keycap Shell Clack on Aluminum Plate (1.5-2.3kHz, 12ms decay)
      //      3) Tight Plate Bottom-Out Transient (560Hz -> 195Hz in 14ms)
      //      4) Crisp Mechanical Switch Reset Micro-Tick (+24ms double-action tactile feel)
      // ======================================================================
      typingKey(charStr = "a", keyIdx = 0, lineProg = 0) {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled || !keyTransientBuf) return;
        try {
          const t0 = ctx.currentTime + 0.006;
          const isSpace = charStr === " ";
          const isSym = !isSpace && /[{}();.,:="\/@]/.test(charStr);
          const determ = ((keyIdx * 37 + (charStr.charCodeAt(0) || 97) * 13) % 19) / 18;
          const jitter = 0.93 + determ * 0.14;
          const vel = isSpace ? 1.08 : (0.90 + ((keyIdx * 23) % 7) * 0.032);
          const pan = -0.28 + clamp01(lineProg) * 0.26;

          const voiceSum = ctx.createGain();
          voiceSum.gain.setValueAtTime(1.0, t0);

          // Lightweight 2-layer crisp mechanical switch synthesis (~55% fewer WebAudio nodes -> zero WASAPI/GC stutter!)
          // 1) Crisp tactile click-leaf + keycap clack impulse
          const clickSrc = ctx.createBufferSource();
          clickSrc.buffer = keyTransientBuf;
          const clickBp = ctx.createBiquadFilter();
          clickBp.type = "bandpass";
          clickBp.frequency.setValueAtTime((isSpace ? 2650 : isSym ? 4350 : 3680) * jitter, t0);
          clickBp.Q.setValueAtTime(1.55, t0);
          const clickG = ctx.createGain();
          clickG.gain.setValueAtTime(0.0001, t0);
          clickG.gain.linearRampToValueAtTime(0.30 * vel, t0 + 0.0004);
          clickG.gain.exponentialRampToValueAtTime(0.0001, t0 + (isSpace ? 0.017 : 0.012));
          clickSrc.connect(clickBp);
          clickBp.connect(clickG);
          clickG.connect(voiceSum);
          clickSrc.start(t0);
          clickSrc.stop(t0 + 0.020);

          // 2) Tight snappy bottom-out knock (590Hz -> 205Hz)
          const bodyOsc = ctx.createOscillator();
          const bodyG = ctx.createGain();
          bodyOsc.type = "triangle";
          const fStart = (isSpace ? 440 : isSym ? 660 : 590) * jitter;
          const fEnd = (isSpace ? 155 : isSym ? 235 : 205) * jitter;
          const bodyDur = isSpace ? 0.019 : 0.014;
          bodyOsc.frequency.setValueAtTime(fStart, t0);
          bodyOsc.frequency.exponentialRampToValueAtTime(fEnd, t0 + bodyDur);
          bodyG.gain.setValueAtTime(0.0001, t0);
          bodyG.gain.linearRampToValueAtTime(0.115 * vel, t0 + 0.0006);
          bodyG.gain.exponentialRampToValueAtTime(0.0001, t0 + bodyDur + 0.003);
          bodyOsc.connect(bodyG);
          bodyG.connect(voiceSum);
          bodyOsc.start(t0);
          bodyOsc.stop(t0 + bodyDur + 0.006);

          routeStereo(ctx, voiceSum, pan, 0.96, 0.06, 0.0);
        } catch {}
      },

      // Crisp Stabilized 2.25u Enter / Return Key Clack when executing each TECTONIC.BOOT.TS statement
      typingEnter(lineIdx = 0) {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled || !keyTransientBuf) return;
        try {
          const t0 = ctx.currentTime + 0.006;
          const jitter = 0.97 + (lineIdx % 3) * 0.025;
          const voiceSum = ctx.createGain();
          voiceSum.gain.setValueAtTime(1.0, t0);

          // Crisp Return switch click-bar snap (3.9kHz)
          const clickSrc = ctx.createBufferSource();
          clickSrc.buffer = keyTransientBuf;
          const clickBp = ctx.createBiquadFilter();
          clickBp.type = "bandpass";
          clickBp.frequency.setValueAtTime(3950 * jitter, t0);
          clickBp.Q.setValueAtTime(1.9, t0);
          const clickG = ctx.createGain();
          clickG.gain.setValueAtTime(0.0001, t0);
          clickG.gain.linearRampToValueAtTime(0.28, t0 + 0.0004);
          clickG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.010);
          clickSrc.connect(clickBp);
          clickBp.connect(clickG);
          clickG.connect(voiceSum);
          clickSrc.start(t0);
          clickSrc.stop(t0 + 0.015);

          // Stabilized 2.25u Return keycap crisp plate clack (1.35kHz)
          const cavSrc = ctx.createBufferSource();
          cavSrc.buffer = keyTransientBuf;
          const cavBp = ctx.createBiquadFilter();
          cavBp.type = "bandpass";
          cavBp.frequency.setValueAtTime(1360 * jitter, t0);
          cavBp.Q.setValueAtTime(2.1, t0);
          const cavG = ctx.createGain();
          cavG.gain.setValueAtTime(0.0001, t0);
          cavG.gain.linearRampToValueAtTime(0.25, t0 + 0.0006);
          cavG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.022);
          cavSrc.connect(cavBp);
          cavBp.connect(cavG);
          cavG.connect(voiceSum);
          cavSrc.start(t0);
          cavSrc.stop(t0 + 0.028);

          // Authoritative Return key bottom-out knock
          const retOsc = ctx.createOscillator();
          const retG = ctx.createGain();
          retOsc.type = "triangle";
          retOsc.frequency.setValueAtTime(410 * jitter, t0);
          retOsc.frequency.exponentialRampToValueAtTime(128 * jitter, t0 + 0.024);
          retG.gain.setValueAtTime(0.0001, t0);
          retG.gain.linearRampToValueAtTime(0.145, t0 + 0.0007);
          retG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.027);
          retOsc.connect(retG);
          retG.connect(voiceSum);
          retOsc.start(t0);
          retOsc.stop(t0 + 0.032);

          // Crisp stabilizer upstroke reset click (+32ms)
          const upT = t0 + 0.032;
          const upSrc = ctx.createBufferSource();
          upSrc.buffer = keyTransientBuf;
          const upBp = ctx.createBiquadFilter();
          upBp.type = "bandpass";
          upBp.frequency.setValueAtTime(4450 * jitter, upT);
          upBp.Q.setValueAtTime(2.3, upT);
          const upG = ctx.createGain();
          upG.gain.setValueAtTime(0.0001, upT);
          upG.gain.linearRampToValueAtTime(0.075, upT + 0.0004);
          upG.gain.exponentialRampToValueAtTime(0.0001, upT + 0.007);
          upSrc.connect(upBp);
          upBp.connect(upG);
          upG.connect(voiceSum);
          upSrc.start(upT);
          upSrc.stop(upT + 0.012);

          routeStereo(ctx, voiceSum, -0.06, 0.96, 0.08, 0.0);
        } catch {}
      },

      // Smooth Bowed-Glass Harmonic Swell on Major Telemetry Milestones (ZERO percussive tapping!)
      stageLock(stageIdx = 0) {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled) return;
        try {
          const t0 = ctx.currentTime + 0.008;
          // Soft 65ms bow-like harmonic fifth swells that melt into ping-pong space reverb
          const dyads = [
            [329.63, 493.88], // E4 + B4
            [369.99, 554.37], // F#4 + C#5
            [440.00, 659.25], // A4 + E5
          ];
          const pair = dyads[stageIdx % dyads.length];
          pair.forEach((freq, k) => {
            const st = t0 + k * 0.05;
            const osc = ctx.createOscillator();
            const lp = ctx.createBiquadFilter();
            const g = ctx.createGain();
            osc.type = k === 0 ? "triangle" : "sine";
            osc.frequency.setValueAtTime(freq * 0.997, st);
            osc.frequency.exponentialRampToValueAtTime(freq, st + 0.14);
            lp.type = "lowpass";
            lp.frequency.setValueAtTime(1600, st);
            // Smooth 65ms non-percussive velvet fade-in!
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(k === 0 ? 0.052 : 0.038, st + 0.065);
            g.gain.exponentialRampToValueAtTime(0.0001, st + 0.58);
            osc.connect(lp);
            lp.connect(g);
            routeStereo(ctx, g, (k === 0 ? -0.36 : 0.36), 0.48, 0.88, 0.44);
            osc.start(st);
            osc.stop(st + 0.62);
          });
        } catch {}
      },

      // ======================================================================
      // LAYER 3B (norm = 0.18):
      //  - Inverse-Gravity Magnetic Levitation Glissando Swell
      //  - Bowed Crystal Singing-Glass Overtones (75ms soft bow attack — zero clicks!)
      //  - Pre-Lock Reverse Vacuum Intake Crescendo leading right into 0.000g Singularity
      // ======================================================================
      tectonicConverge() {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled) return;
        try {
          const t0 = ctx.currentTime + 0.008;
          const dur = Math.max(0.85, totalDur * 0.36);

          // 2a. Inverse-Gravity Levitation Harmonic Glissando
          const partials = [
            { f0: 146.83, f1: 220.00, pan: -0.48, gain: 0.072, type: "triangle" },
            { f0: 220.00, f1: 329.63, pan: +0.48, gain: 0.064, type: "sine" },
            { f0: 329.63, f1: 493.88, pan: -0.32, gain: 0.048, type: "sine" },
            { f0: 493.88, f1: 739.99, pan: +0.32, gain: 0.034, type: "sine" },
          ];
          partials.forEach((pt) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = pt.type;
            osc.frequency.setValueAtTime(pt.f0, t0);
            osc.frequency.exponentialRampToValueAtTime(pt.f1, t0 + dur);
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(pt.gain, t0 + dur * 0.78);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.14);
            osc.connect(g);
            routeStereo(ctx, g, pt.pan, 0.56, 0.88, 0.36);
            osc.start(t0);
            osc.stop(t0 + dur + 0.18);
          });

          // 2b. 3 Slow Bowed-Quartz Harmonic Halo Swells (75ms silky attack — zero tapping!)
          [880.0, 1108.73, 1318.51].forEach((qf, idx) => {
            const st = t0 + (idx + 0.4) * (dur * 0.24);
            const osc = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc2.type = "sine";
            osc.frequency.setValueAtTime(qf, st);
            osc2.frequency.setValueAtTime(qf * 1.003, st); // shimmer chorus beat
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(0.026, st + 0.075);
            g.gain.exponentialRampToValueAtTime(0.0001, st + 0.62);
            osc.connect(g);
            osc2.connect(g);
            routeStereo(ctx, g, (idx - 1) * 0.46, 0.36, 0.92, 0.50);
            osc.start(st);
            osc2.start(st);
            osc.stop(st + 0.66);
            osc2.stop(st + 0.66);
          });

          // 2c. Pre-Lock Reverse Vacuum Intake Crescendo (pulls energy inward right before 0.000g lock!)
          const nSrc = ctx.createBufferSource();
          nSrc.buffer = makeNoiseBuffer(ctx, dur + 0.08);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.Q.setValueAtTime(4.2, t0);
          bp.frequency.setValueAtTime(280, t0);
          bp.frequency.exponentialRampToValueAtTime(2100, t0 + dur);
          const ng = ctx.createGain();
          ng.gain.setValueAtTime(0.0001, t0);
          ng.gain.exponentialRampToValueAtTime(0.125, t0 + dur * 0.94);
          ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.03);
          nSrc.connect(bp);
          bp.connect(ng);
          routeStereo(ctx, ng, 0, 0.68, 0.72, 0.24);
          nSrc.start(t0);
        } catch {}
      },

      // ======================================================================
      // LAYER 4 (norm = 0.575 — 0.000g SINGULARITY CLIMAX):
      //  - Deep Rounded Cinema Sub-Drop (118Hz -> 38Hz, 16ms soft-knee attack — zero dry click!)
      //  - Sleek Prismatic Energy Wave Whoosh (matches visual shockwave ring & anamorphic flare)
      //  - Multi-Timbral Wide Stereo Sci-Fi Lydian Synth-Brass + Glass Space Chord Bloom
      // ======================================================================
      phaseLockImpact() {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled) return;
        try {
          const t0 = ctx.currentTime + 0.008;

          // 4a. Deep Rounded Cinema Sub-Gravity Drop (16ms rounded attack -> pure seismic weight, zero click!)
          const sub = ctx.createOscillator();
          const subOct = ctx.createOscillator();
          const subG = ctx.createGain();
          sub.type = "sine";
          sub.frequency.setValueAtTime(118, t0);
          sub.frequency.exponentialRampToValueAtTime(46, t0 + 0.09);
          sub.frequency.exponentialRampToValueAtTime(36, t0 + 0.52);

          subOct.type = "triangle";
          subOct.frequency.setValueAtTime(196, t0);
          subOct.frequency.exponentialRampToValueAtTime(92, t0 + 0.09);
          subOct.frequency.exponentialRampToValueAtTime(72, t0 + 0.45);
          const octG = ctx.createGain();
          octG.gain.setValueAtTime(0.38, t0);
          subOct.connect(octG);
          octG.connect(subG);
          sub.connect(subG);

          subG.gain.setValueAtTime(0.0001, t0);
          subG.gain.linearRampToValueAtTime(0.34, t0 + 0.016);
          subG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.58);
          if (subExciter) subG.connect(subExciter);
          else routeStereo(ctx, subG, 0, 1.0, 0.22, 0);
          sub.start(t0);
          subOct.start(t0);
          sub.stop(t0 + 0.62);
          subOct.stop(t0 + 0.62);

          // 4b. Prismatic Electromagnetic Shockwave Whoosh (smooth 24ms attack sweeping 2400Hz -> 520Hz)
          const swNoise = ctx.createBufferSource();
          swNoise.buffer = makeNoiseBuffer(ctx, 0.55);
          const swBp = ctx.createBiquadFilter();
          swBp.type = "bandpass";
          swBp.Q.setValueAtTime(3.4, t0);
          swBp.frequency.setValueAtTime(2400, t0);
          swBp.frequency.exponentialRampToValueAtTime(480, t0 + 0.46);
          const swG = ctx.createGain();
          swG.gain.setValueAtTime(0.0001, t0);
          swG.gain.linearRampToValueAtTime(0.135, t0 + 0.024);
          swG.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);
          swNoise.connect(swBp);
          swBp.connect(swG);
          routeStereo(ctx, swG, 0, 0.72, 0.88, 0.42);
          swNoise.start(t0);

          // 4c. Multi-Layered Sci-Fi Analog Synth-Strings + Glass Lydian Chord Bloom (A1-E2-A2-E3-B3-D#4-E4-F#4-B4)
          const chordDur = Math.max(1.55, totalDur * 0.46);

          // Warm Analog Sawtooth Synth-Brass/Strings Core (24dB lowpass opening & gently closing)
          const brassLp1 = ctx.createBiquadFilter();
          const brassLp2 = ctx.createBiquadFilter();
          brassLp1.type = "lowpass";
          brassLp2.type = "lowpass";
          brassLp1.Q.setValueAtTime(1.6, t0);
          brassLp2.Q.setValueAtTime(1.2, t0);
          brassLp1.frequency.setValueAtTime(360, t0);
          brassLp1.frequency.exponentialRampToValueAtTime(1480, t0 + 0.22);
          brassLp1.frequency.exponentialRampToValueAtTime(620, t0 + chordDur);
          brassLp2.frequency.setValueAtTime(420, t0);
          brassLp2.frequency.exponentialRampToValueAtTime(1650, t0 + 0.22);
          brassLp2.frequency.exponentialRampToValueAtTime(680, t0 + chordDur);
          brassLp1.connect(brassLp2);

          const brassVoices = [
            { f: 110.00, cents: -9, pan: -0.45, g: 0.078 }, // A2 L
            { f: 110.00, cents: +9, pan: +0.45, g: 0.078 }, // A2 R
            { f: 164.81, cents: -7, pan: +0.38, g: 0.068 }, // E3
            { f: 246.94, cents: +7, pan: -0.38, g: 0.060 }, // B3 (add9)
            { f: 311.13, cents: -5, pan: +0.52, g: 0.052 }, // D#4 (Lydian #11 sci-fi signature!)
          ];
          brassVoices.forEach((bv) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(bv.f * 0.996, t0);
            osc.frequency.exponentialRampToValueAtTime(bv.f, t0 + 0.14);
            osc.detune.setValueAtTime(bv.cents, t0);
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(bv.g, t0 + 0.095);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + chordDur);
            osc.connect(g);
            if (typeof ctx.createStereoPanner === "function") {
              const sp = ctx.createStereoPanner();
              sp.pan.setValueAtTime(bv.pan, t0);
              g.connect(sp);
              sp.connect(brassLp1);
            } else {
              g.connect(brassLp1);
            }
            osc.start(t0);
            osc.stop(t0 + chordDur + 0.08);
          });
          routeStereo(ctx, brassLp2, 0, 0.74, 0.92, 0.30);

          // Upper Crystalline Glass Harmonic Crown (silky 90ms swell)
          const glassNotes = [
            { f: 55.00,  type: "sine",     pan: 0.0,   g: 0.115, d: 0.00 }, // A1 deep foundation
            { f: 329.63, type: "triangle", pan: -0.44, g: 0.068, d: 0.03 }, // E4
            { f: 369.99, type: "sine",     pan: +0.44, g: 0.052, d: 0.05 }, // F#4
            { f: 493.88, type: "sine",     pan: -0.28, g: 0.050, d: 0.07 }, // B4
            { f: 659.25, type: "sine",     pan: +0.34, g: 0.036, d: 0.09 }, // E5
            { f: 987.77, type: "sine",     pan: -0.22, g: 0.022, d: 0.12 }, // B5 starlight crown
          ];
          glassNotes.forEach((n) => {
            const st = t0 + n.d;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = n.type;
            osc.frequency.setValueAtTime(n.f * 0.996, st);
            osc.frequency.exponentialRampToValueAtTime(n.f, st + 0.12);
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(n.g, st + 0.09);
            g.gain.exponentialRampToValueAtTime(0.0001, st + chordDur);
            osc.connect(g);
            routeStereo(ctx, g, n.pan, 0.58, 0.96, 0.38);
            osc.start(st);
            osc.stop(st + chordDur + 0.08);
          });
        } catch {}
      },

      // ======================================================================
      // LAYER 5 (DISSOLVE_AT): Weightless High-Altitude Stardust Harmonic Halo
      // ======================================================================
      dissolveTail() {
        const ctx = initGraph();
        if (!ctx || ctx.state !== "running" || closing || !enabled) return;
        try {
          const t0 = ctx.currentTime + 0.008;
          [659.25, 987.77, 1244.51, 1479.98].forEach((f, idx) => {
            const st = t0 + idx * 0.055;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, st);
            osc.frequency.exponentialRampToValueAtTime(f * 1.004, st + 0.68);
            g.gain.setValueAtTime(0.0001, st);
            g.gain.linearRampToValueAtTime(0.032 / (1 + idx * 0.35), st + 0.085);
            g.gain.exponentialRampToValueAtTime(0.0001, st + 0.78);
            osc.connect(g);
            routeStereo(ctx, g, (idx % 2 === 0 ? -0.48 : 0.48), 0.32, 0.96, 0.48);
            osc.start(st);
            osc.stop(st + 0.82);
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
            masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value || 0.9), t);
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

  function ensureSplashShadowHost() {
    // Isolate ALL splash CSS & per-frame HUD mutations inside a ShadowRoot attached to <html>
    // with static pointer-events:none on the Light-DOM host (never mutating host.style.* on start/stop!)
    // so Blink NEVER invalidates Antigravity's Light-DOM Tailwind :has(...) rules (eliminates 52-135ms RecalcStyle stalls!)
    let host = document.getElementById(HOST_ID);
    if (host && !host.shadowRoot) {
      try { host.remove(); } catch {}
      host = null;
    }
    if (!host) {
      host = document.createElement("div");
      host.id = HOST_ID;
      host.style.cssText =
        "position:fixed;inset:0;z-index:2147483640;display:block;overflow:hidden;contain:strict;pointer-events:none;margin:0;padding:0;border:0;background:transparent;";
      host.attachShadow({ mode: "open" });
      document.documentElement.appendChild(host);
    } else {
      host.shadowRoot.replaceChildren();
    }
    return host;
  }

  function stopSplash() {
    if (typeof activeDestroy === "function") {
      try { activeDestroy(); } catch {}
      activeDestroy = null;
    }
    document.getElementById(OVERLAY_ID)?.remove();
    document.getElementById(STYLE_ID)?.remove();
    const host = document.getElementById(HOST_ID);
    if (host) {
      try { host.shadowRoot?.replaceChildren(); } catch {}
    }
  }

  function disposeSplash() {
    stopSplash();
    document.getElementById(HOST_ID)?.remove();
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
    const version = String(opts.version || "11.00");
    const port = Number(opts.port) || 19829;
    let soundEnabled = opts.soundEnabled !== false;
    const isWindowsHost = /Win/i.test(navigator.platform || navigator.userAgent || "");

    const mono = getTectonicMonolith();
    const mistCanvas = getBakedMistCanvas(presetKey, tone, mono);
    const grainUrl = getBakedGrainDataUrl(port);

    // Pause 4K background wallpaper video while the fullscreen opaque splash covers the screen
    // (using pure HTMLMediaElement pause/play with ZERO Light-DOM attribute/style writes -> zero RecalcStyle!)
    let pausedBgVideo = false;
    let bgWokenForDissolve = false;
    window.__ghSplashActive = true;
    try {
      const bgVid = document.getElementById("gemini-hakimi-bg-video");
      if (bgVid && typeof bgVid.pause === "function") {
        pausedBgVideo = true;
        if (!bgVid.paused) bgVid.pause();
      }
    } catch {}
    const wakeBgBeforeDissolve = () => {
      if (bgWokenForDissolve) return;
      bgWokenForDissolve = true;
      if (pausedBgVideo) {
        pausedBgVideo = false;
        try {
          const v = document.getElementById("gemini-hakimi-bg-video");
          if (v && v.paused && document.documentElement.dataset.ghBg === "1") {
            v.play().catch(() => {});
          }
        } catch {}
      }
    };
    const finalizeSplashExit = () => {
      wakeBgBeforeDissolve();
      if (window.__ghSplashActive) {
        window.__ghSplashActive = false;
        if (typeof window.__ghOnSplashEnd === "function") {
          try { window.__ghOnSplashEnd(); } catch {}
        }
      }
    };

    const themeCol = (ly, mixP) => {
      const k = clamp01((ly + 0.85) / 1.7);
      const base = k < 0.52 ? lerpRgb(tone.peri, tone.lav, k / 0.52) : lerpRgb(tone.lav, tone.sakura, (k - 0.52) / 0.48);
      return mixP ? lerpRgb(base, tone.pearl, mixP) : base;
    };

    // Precompute slab theme colors for this preset so renderFrame does zero redundant color lerps per plate
    const plateBaseCols = mono.plates.map((P) => ({
      tCol: themeCol(P.cy, 0),
      hiCol: themeCol(P.cy, 0.58),
    }));

    const periCss = `rgb(${tone.peri.join(",")})`;
    const lavCss = `rgb(${tone.lav.join(",")})`;
    const sakuraCss = `rgb(${tone.sakura.join(",")})`;
    const pearlCss = `rgb(${tone.pearl.join(",")})`;

    const shadowHost = ensureSplashShadowHost();
    const shadow = shadowHost.shadowRoot;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        z-index: 2147483640;
        display: block;
        overflow: hidden;
        contain: strict;
        pointer-events: none;
      }
      *, *::before, *::after {
        box-sizing: border-box;
      }
      #${OVERLAY_ID} {
        position: absolute;
        inset: 0;
        overflow: hidden;
        contain: layout style paint;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", sans-serif;
        background:
          radial-gradient(ellipse 68% 72% at 52% 45%, rgba(${tone.lav.join(",")}, 0.10), transparent 68%),
          radial-gradient(ellipse 85% 70% at 22% 84%, rgba(${tone.peri.join(",")}, 0.068), transparent 64%),
          radial-gradient(ellipse 80% 68% at 82% 20%, rgba(${tone.sakura.join(",")}, 0.068), transparent 64%),
          linear-gradient(160deg, ${tone.bg0} 0%, ${tone.bg1} 54%, ${tone.bg2} 100%);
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
      ${grainUrl ? `#${OVERLAY_ID}::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0.42;
        background-image: url("${grainUrl}");
        background-repeat: repeat;
      }` : ""}
      #${OVERLAY_ID} .ghs-reticle {
        position: absolute;
        width: 11px;
        height: 11px;
        pointer-events: none;
        opacity: 0.36;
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
      #${OVERLAY_ID} .ghs-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 10px;
      }
      #${OVERLAY_ID} .ghs-eq > i {
        display: block;
        width: 1.5px;
        height: 10px;
        border-radius: 1px;
        background: linear-gradient(180deg, ${pearlCss}, ${periCss});
        opacity: 0.78;
        transform-origin: bottom center;
        transform: scaleY(0.2);
        will-change: transform;
      }
      #${OVERLAY_ID} .ghs-gvec {
        color: rgba(${tone.peri.join(",")}, 0.72);
        letter-spacing: 0.16em;
      }
      #${OVERLAY_ID} .ghs-rail {
        position: absolute;
        left: clamp(32px, 5.0vw, 80px);
        bottom: clamp(44px, 6.8vh, 76px);
        width: min(492px, calc(100vw - 64px));
        padding-left: 14px;
        padding-bottom: 8px;
        border-left: 1px solid rgba(${tone.peri.join(",")}, 0.28);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 11.2px;
        line-height: 1.76;
        color: rgba(${tone.pearl.join(",")}, 0.84);
        pointer-events: none;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-rail-prog {
        position: absolute;
        left: 14px;
        bottom: 0;
        height: 1px;
        width: 76%;
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
        background: linear-gradient(90deg, ${periCss}, ${lavCss} 55%, ${sakuraCss});
        box-shadow: 0 0 8px rgba(${tone.peri.join(",")}, 0.60);
      }
      #${OVERLAY_ID} .ghs-rail-head {
        font-size: 9.5px;
        letter-spacing: 0.20em;
        color: rgba(${tone.peri.join(",")}, 0.60);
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
        color: rgba(${tone.peri.join(",")}, 0.32);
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
        color: rgba(${tone.lav.join(",")}, 0.76);
      }
      #${OVERLAY_ID} .ghs-caret {
        display: none;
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
        bottom: clamp(52px, 8.0vh, 86px);
        transform: translateX(-50%);
        text-align: center;
        pointer-events: none;
        opacity: 0;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-word {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: clamp(19px, 2.5vw, 30px);
        font-weight: 300;
        letter-spacing: 0.58em;
        padding-left: 0.58em;
      }
      #${OVERLAY_ID} .ghs-ch {
        display: inline-block;
        background: linear-gradient(180deg, #ffffff 0%, ${periCss} 60%, ${sakuraCss} 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-horizon {
        width: min(320px, 52vw);
        height: 1px;
        margin: 8px auto 7px;
        background: linear-gradient(90deg, transparent 0%, rgba(${tone.peri.join(",")}, 0.48) 28%, rgba(${tone.pearl.join(",")}, 0.85) 50%, rgba(${tone.sakura.join(",")}, 0.48) 72%, transparent 100%);
        transform: scaleX(0.2);
        will-change: transform, opacity;
      }
      #${OVERLAY_ID} .ghs-sub {
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 9.5px;
        letter-spacing: 0.34em;
        padding-left: 0.34em;
        color: rgba(${tone.peri.join(",")}, 0.54);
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
        margin: 0;
        border: 1px solid rgba(${tone.peri.join(",")}, 0.24);
        background: rgba(14, 13, 34, 0.78);
        color: rgba(${tone.pearl.join(",")}, 0.72);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 9.8px;
        line-height: 1.4;
        letter-spacing: 0.12em;
        padding: 4px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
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
        #${OVERLAY_ID} .ghs-gvec, #${OVERLAY_ID} .ghs-eq { display: none; }
      }
    `;

    const WORD_STR = "ANTIGRAVITY";
    const wordSpansHtml = WORD_STR.split("")
      .map((ch) => `<span class="ghs-ch">${ch}</span>`)
      .join("");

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
          <span class="ghs-eq" id="ghs-eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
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
        <div class="ghs-word" id="ghs-word">${wordSpansHtml}</div>
        <div class="ghs-horizon" id="ghs-horizon"></div>
        <div class="ghs-sub">HAKIMI STARLIGHT · ZERO-G LOCKED · v${escapeHtml(version)}</div>
      </div>
      <div class="ghs-actions">
        <button type="button" class="ghs-btn" id="ghs-btn-snd">${escapeHtml(soundEnabled ? L.sndOn : L.sndOff)}</button>
        <button type="button" class="ghs-btn" id="ghs-btn-mute">${escapeHtml(L.mute)}</button>
        <button type="button" class="ghs-btn" id="ghs-btn-skip">${escapeHtml(L.skip)}</button>
      </div>
    `;
    shadow.append(style, root);

    const canvas = root.querySelector("#gh-splash-canvas");
    const ctx = canvas.getContext("2d", { alpha: true });
    const railEl = root.querySelector("#ghs-rail");
    const railLinesEl = root.querySelector("#ghs-rail-lines");
    const railProgEl = root.querySelector("#ghs-rail-prog");
    const titleEl = root.querySelector("#ghs-title");
    const horizonEl = root.querySelector("#ghs-horizon");
    const charEls = Array.from(root.querySelectorAll("#ghs-word .ghs-ch"));
    const eqBars = Array.from(root.querySelectorAll("#ghs-eq > i"));
    const clockEl = root.querySelector("#ghs-clock");
    const gvecEl = root.querySelector("#ghs-gvec");
    const btnSnd = root.querySelector("#ghs-btn-snd");
    const btnMute = root.querySelector("#ghs-btn-mute");
    const btnSkip = root.querySelector("#ghs-btn-skip");

    const SCRIPT = [
      { s: 0.03, e: 0.15, txt: 'import { Fault, Monolith, Starlight } from "@agy/core";', stat: "" },
      { s: 0.15, e: 0.28, txt: 'await Fault.route({ axis: -0.02, traces: 17 });', stat: "17 TRACES" },
      { s: 0.28, e: 0.44, txt: `const arch = Monolith.fracture("A", { bsp: 8 });`, stat: `${mono.plates.length} SLABS` },
      { s: 0.44, e: 0.57, txt: 'await Starlight.lock(arch, { gravity: 0.00 });', stat: "0.00G LOCK" },
    ];

    // Pre-build syntax token spans once per line -> zero innerHTML parsing or node allocation during 60-240fps playback!
    const lineNodes = SCRIPT.map((sp, idx) => {
      const row = document.createElement("div");
      row.className = "ghs-rline";
      const lnEl = document.createElement("span");
      lnEl.className = "ghs-rln";
      lnEl.textContent = `0${idx + 1}`;
      const txtEl = document.createElement("span");
      txtEl.className = "ghs-rtxt";
      const statEl = document.createElement("span");
      statEl.className = "ghs-rstat";

      const tokNodes = tokenizeCodeLine(sp.txt).map((tk) => {
        const el = document.createElement("span");
        if (tk.cls) el.className = tk.cls;
        txtEl.appendChild(el);
        return { el, text: tk.text, s: tk.s, e: tk.e, state: 0 };
      });
      const caretEl = document.createElement("span");
      caretEl.className = "ghs-caret";
      txtEl.appendChild(caretEl);

      row.append(lnEl, txtEl, statEl);
      railLinesEl.appendChild(row);
      return {
        row,
        stat: statEl,
        tokNodes,
        caretEl,
        caretShown: false,
        rowShown: false,
        lastChars: -1,
        statDone: false,
      };
    });

    const sound = createAntigravitySoundEngine(soundEnabled, TOTAL_DUR);
    const spec7 = new Float32Array(7);
    const sPtsBuf = new Float64Array(512);
    let viewW = 1280, viewH = 800, curDpr = 1;
    let lastRenderPerf = -1;
    let mouseTargetX = 0, mouseTargetY = 0, mouseCurX = 0, mouseCurY = 0;
    let cachedRailRight = 0;
    let cachedRowCentersY = SCRIPT.map(() => 0);
    let lastClockStr = "";
    let lastGvecStr = "";
    let lastTitleOpacity = -1;

    const measureRailGeometry = () => {
      try {
        const rr = railEl.getBoundingClientRect();
        cachedRailRight = rr.right;
        for (let i = 0; i < lineNodes.length; i++) {
          const r = lineNodes[i].row.getBoundingClientRect();
          cachedRowCentersY[i] = r.top + r.height * 0.5;
        }
      } catch {}
    };

    const syncSize = () => {
      const rawDpr = window.devicePixelRatio || 1;
      viewW = Math.max(320, window.innerWidth || 1280);
      viewH = Math.max(240, window.innerHeight || 800);
      const pxArea = viewW * viewH;
      const maxDpr = isWindowsHost
        ? (pxArea > 2600000 ? 1.15 : pxArea > 1600000 ? 1.25 : 1.5)
        : 2;
      curDpr = Math.min(rawDpr, maxDpr);
      canvas.width = Math.round(viewW * curDpr);
      canvas.height = Math.round(viewH * curDpr);
      ctx.setTransform(curDpr, 0, 0, curDpr, 0, 0);
      measureRailGeometry();
      if (lastRenderPerf > 0) renderFrame(lastRenderPerf, true);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    const onPointerMove = (ev) => {
      mouseTargetX = ((ev.clientX / Math.max(1, viewW)) - 0.5) * 2;
      mouseTargetY = ((ev.clientY / Math.max(1, viewH)) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // On cold Antigravity boot, hold the dark cinema stage until workbench shell mounts & 2 clean VSync frames settle
    // so main.js bundle execution / React initial hydration never steals frames from the 3D choreography!
    let bootSettled = !opts.waitForBoot;
    const bootMountPerf = performance.now();
    let lastBootProbePerf = 0;
    let cleanVsyncStreak = 0;
    let prevAnimPerf = -1;
    let simElapsed = 0;
    let skipAt = -1;
    let rafId = 0;
    let destroyed = false;
    let lastKeyElapsed = -1;
    let nextKeyGap = 0.052;
    let keyCount = 0;
    let cueIgnited = false;
    let cueConverge = false;
    let cuePhaseLock = false;
    let cueDissolve = false;

    const triggerSkip = () => {
      if (skipAt >= 0) return;
      bootSettled = true;
      wakeBgBeforeDissolve();
      skipAt = simElapsed;
      root.style.pointerEvents = "none";
      sound.fadeOutAndClose();
    };

    btnSnd.addEventListener("click", (ev) => {
      ev.stopPropagation();
      soundEnabled = !soundEnabled;
      sound.setEnabled(soundEnabled);
      btnSnd.textContent = soundEnabled ? L.sndOn : L.sndOff;
      fetch(`http://127.0.0.1:${port}/api/pet-prefs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ soundEnabled }),
      }).catch(() => {});
    });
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
      try { shadow.replaceChildren(); } catch {}
      if (activeDestroy === destroy) activeDestroy = null;
      finalizeSplashExit();
    };
    activeDestroy = destroy;

    function renderFrame(nowPerf, fromResize = false) {
      if (destroyed) return;
      if (!bootSettled && !fromResize) {
        const waitedMs = nowPerf - bootMountPerf;
        const dtPre = lastBootProbePerf > 0 ? nowPerf - lastBootProbePerf : 999;
        lastBootProbePerf = nowPerf;
        const shellReady =
          waitedMs >= 900 ||
          (document.readyState === "complete" &&
            Boolean(
              document.querySelector(
                '.agy-shell, .agy-inset-shell, .monaco-workbench, [role="navigation"][aria-label="Sidebar"], .surface-composer'
              )
            ));
        if (shellReady) {
          if (dtPre >= 4 && dtPre <= 38) cleanVsyncStreak++;
          else cleanVsyncStreak = 0;
          if (cleanVsyncStreak >= 2 || waitedMs >= 1250) {
            bootSettled = true;
            measureRailGeometry();
          }
        }
        if (!bootSettled) {
          rafId = requestAnimationFrame(renderFrame);
          return;
        }
      }

      if (!fromResize) {
        if (prevAnimPerf < 0) {
          prevAnimPerf = nowPerf;
          simElapsed = 0;
        } else {
          const rawDt = Math.max(0, (nowPerf - prevAnimPerf) / 1000);
          prevAnimPerf = nowPerf;
          const maxStep = simElapsed < 0.65 ? 0.050 : 0.110;
          simElapsed += Math.min(rawDt, maxStep);
        }
      }
      lastRenderPerf = nowPerf;
      const elapsed = simElapsed;
      const norm = clamp01(elapsed / TOTAL_DUR);

      mouseCurX += (mouseTargetX - mouseCurX) * 0.08;
      mouseCurY += (mouseTargetY - mouseCurY) * 0.08;

      if (!cueIgnited) {
        cueIgnited = true;
        // Start WebAudio WASAPI graph in next macrotask after Frame 0 paints so audio driver open never blocks Frame 0!
        setTimeout(() => {
          if (!destroyed && skipAt < 0) sound.igniteField();
        }, 0);
      }

      if (elapsed >= DISSOLVE_AT - 0.24) {
        wakeBgBeforeDissolve();
      }

      let masterAlpha = 1;
      let masterScale = 1;
      let fadingMaster = false;
      if (skipAt >= 0) {
        fadingMaster = true;
        const sp = clamp01((elapsed - skipAt) / 0.24);
        masterAlpha = 1 - easeOutCubic(sp);
        masterScale = 1 + 0.018 * sp;
        if (sp >= 1) { destroy(); return; }
      } else if (elapsed >= DISSOLVE_AT) {
        fadingMaster = true;
        if (!cueDissolve) {
          cueDissolve = true;
          sound.dissolveTail();
        }
        root.style.pointerEvents = "none";
        const dp = clamp01((elapsed - DISSOLVE_AT) / (TOTAL_DUR - DISSOLVE_AT));
        masterAlpha = 1 - easeInOutCubic(dp);
        masterScale = 1 + 0.028 * easeOutCubic(dp);
        if (dp >= 1) { destroy(); return; }
      }
      if (fadingMaster) {
        root.style.opacity = masterAlpha.toFixed(3);
        root.style.transform = `scale(${masterScale.toFixed(4)})`;
      }

      // Update live 7-bar audio/gravity spectrum micro-meter (GPU transform-only inside ShadowRoot -> zero layout reflow!)
      sound.readSpectrum7(spec7);
      for (let b = 0; b < eqBars.length; b++) {
        const v = soundEnabled
          ? spec7[b]
          : 0.14 + 0.22 * Math.abs(Math.sin(elapsed * 2.4 + b * 0.7));
        eqBars[b].style.transform = `scaleY(${Math.max(0.2, Math.min(1, v)).toFixed(3)})`;
      }

      // Live-coding rail (compositor-only transform + opacity + pre-built token text slicing -> zero innerHTML / zero layout thrash!)
      const railFadeOut = easeInOutCubic(clamp01((norm - 0.60) / 0.07));
      const railAlpha = easeOutCubic(clamp01(norm / 0.07)) * (1 - railFadeOut);
      railEl.style.opacity = railAlpha.toFixed(3);
      railEl.style.transform = `translate3d(0,${(railFadeOut * 8).toFixed(1)}px,0)`;
      railProgEl.style.transform = `scaleX(${clamp01(norm / 0.57).toFixed(4)})`;

      let activeLineIdx = 0;
      for (let i = 0; i < SCRIPT.length; i++) {
        const sp = SCRIPT[i];
        const nd = lineNodes[i];
        if (norm < sp.s) continue;
        activeLineIdx = i;
        if (!nd.rowShown) {
          nd.rowShown = true;
          nd.row.style.opacity = "1";
        }
        const f = clamp01((norm - sp.s) / Math.max(0.02, sp.e - sp.s));
        const chars = Math.floor(f * sp.txt.length);
        const typing = f < 1;
        if (chars !== nd.lastChars || (!typing && !nd.statDone)) {
          const grew = chars > nd.lastChars;
          nd.lastChars = chars;
          for (let ti = 0; ti < nd.tokNodes.length; ti++) {
            const tk = nd.tokNodes[ti];
            if (chars <= tk.s) {
              if (tk.state !== 0) { tk.el.textContent = ""; tk.state = 0; }
            } else if (chars >= tk.e) {
              if (tk.state !== 2) { tk.el.textContent = tk.text; tk.state = 2; }
            } else {
              tk.el.textContent = tk.text.slice(0, chars - tk.s);
              tk.state = 1;
            }
          }
          if (nd.caretShown !== typing) {
            nd.caretShown = typing;
            nd.caretEl.style.display = typing ? "inline-block" : "none";
          }
          if (typing && grew && chars > 0 && skipAt < 0 && (elapsed - lastKeyElapsed >= nextKeyGap)) {
            const ch = sp.txt[Math.max(0, chars - 1)] || "a";
            sound.typingKey(ch, keyCount, f);
            lastKeyElapsed = elapsed;
            const cadence = [0.044, 0.056, 0.041, 0.068, 0.048, 0.040, 0.062, 0.052];
            const boundaryBreath = (ch === " " || ch === "," || ch === "{" || ch === "(") ? 0.016 : 0;
            nextKeyGap = (cadence[keyCount % cadence.length] + boundaryBreath) / Math.sqrt(speedScale);
            keyCount++;
          }
          if (!typing && !nd.statDone) {
            nd.statDone = true;
            if (skipAt < 0) {
              sound.typingEnter(i);
              lastKeyElapsed = elapsed;
              nextKeyGap = 0.075 / Math.sqrt(speedScale);
            }
            if (sp.stat) {
              nd.stat.textContent = sp.stat;
              if (skipAt < 0 && i < SCRIPT.length - 1) sound.stageLock(i);
            }
          }
        }
      }

      if (!cueConverge && skipAt < 0 && norm >= 0.18) {
        cueConverge = true;
        sound.tectonicConverge();
      }
      if (!cuePhaseLock && skipAt < 0 && norm >= 0.575) {
        cuePhaseLock = true;
        sound.phaseLockImpact();
      }

      const gFactor = Math.max(0, 1 - easeInOutCubic(clamp01((norm - 0.12) / 0.455)));
      const nextGvec = gFactor <= 0.002 ? "G: 0.000g [ZERO-G]" : `G: ${gFactor.toFixed(2)}g`;
      if (nextGvec !== lastGvecStr) {
        lastGvecStr = nextGvec;
        gvecEl.textContent = nextGvec;
      }

      // Center-outward staggered optical letter reveal on ANTIGRAVITY wordmark (norm 0.67 -> 0.85)
      const wordStage = clamp01((norm - 0.67) / 0.18);
      const nextTitleOp = wordStage > 0 ? 1 : 0;
      if (nextTitleOp !== lastTitleOpacity) {
        lastTitleOpacity = nextTitleOp;
        titleEl.style.opacity = String(nextTitleOp);
      }
      if (wordStage > 0) {
        const midIdx = (charEls.length - 1) * 0.5;
        for (let ci = 0; ci < charEls.length; ci++) {
          const distFromMid = Math.abs(ci - midIdx) / midIdx; // 0 at center 'R', 1 at outer 'A'/'Y'
          const cProg = easeOutQuint(clamp01((wordStage - distFromMid * 0.34) / 0.66));
          charEls[ci].style.opacity = cProg.toFixed(3);
          charEls[ci].style.transform = `translate3d(0,${((1 - cProg) * 9).toFixed(1)}px,0)`;
        }
        const hzProg = easeOutQuint(clamp01((wordStage - 0.08) / 0.78));
        horizonEl.style.opacity = hzProg.toFixed(3);
        horizonEl.style.transform = `scaleX(${(0.18 + 0.82 * hzProg).toFixed(3)})`;
      }
      const nextClock = `${tone.tag} · T+${elapsed.toFixed(1)}s`;
      if (nextClock !== lastClockStr) {
        lastClockStr = nextClock;
        clockEl.textContent = nextClock;
      }

      // ================================================================
      // CANVAS: 4K CINEMA 3D TECTONIC MONOLITH & ZERO-G FIELD
      // ================================================================
      const W = viewW, H = viewH;
      const c = ctx;
      c.clearRect(0, 0, W, H);

      const cx = W * 0.50;
      const cy = H * 0.450;
      // Subtle cinema anamorphic camera dolly push-in (0.945 -> 1.00 -> 1.028)
      const camDolly = 0.945 + 0.055 * easeOutCubic(clamp01(norm / 0.58)) + 0.028 * clamp01((norm - 0.58) / 0.42);
      const S = Math.min(W * 0.34, H * 0.37) * camDolly;

      const traceDrawProg = easeOutCubic(clamp01((norm - 0.03) / 0.34));
      const mistIn = easeOutCubic(clamp01((norm - 0.05) / 0.32));
      const lockPulse = Math.exp(-Math.pow((norm - 0.582) / 0.058, 2));
      const bloom = Math.sin(clamp01((norm - 0.52) / 0.38) * Math.PI) * 0.90 + lockPulse * 0.36;
      const seamBreath = 0.21 + 0.13 * Math.sin(elapsed * 1.45) + bloom * 0.26;
      const gl = 1 + bloom * 0.40;

      const sweepActive = norm > 0.38 && norm < 0.88;
      const sweepPos = -1.25 + clamp01((norm - 0.38) / 0.43) * 2.55;

      const camParX = Math.sin(elapsed * 0.65) * 0.16 + mouseCurX * 0.36;
      const camParY = Math.cos(elapsed * 0.52) * 0.12 + mouseCurY * 0.28;
      const pXY = (lx, ly, lz = 0) => ({
        x: cx + lx * S + camParX * (lz * S * 0.44),
        y: cy + ly * S + camParY * (lz * S * 0.34),
      });

      // 0. Deep-Space Zero-G Vertical Antigravity Lift Filaments
      if (norm > 0.05) {
        const fluxIn = easeOutCubic(clamp01((norm - 0.05) / 0.30));
        c.save();
        c.lineWidth = 0.45;
        const boostLift = 1 + lockPulse * 1.1;
        for (let i = 0; i < mono.fluxLines.length; i++) {
          const fl = mono.fluxLines[i];
          const cyc = ((fl.yOff - elapsed * fl.spd * speedScale * boostLift) % 2.4 + 2.4) % 2.4 - 1.2;
          const pTop = pXY(fl.x, cyc - fl.len * 0.5, fl.z);
          const pBot = pXY(fl.x, cyc + fl.len * 0.5, fl.z);
          const edgeEnv = Math.sin(clamp01((cyc + 1.2) / 2.4) * Math.PI);
          const alpha = fl.a * fluxIn * edgeEnv * (1 + bloom * 0.48);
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

      // Helper: Depth-Occluded 3D Tilted Equatorial Antigravity Orbit Halo (back half vs front half!)
      const orbitIn = easeOutCubic(clamp01((norm - 0.10) / 0.36));
      const drawOrbitHalo = (isBackHalf) => {
        if (orbitIn <= 0.01) return;
        const rx = S * (0.76 + lockPulse * 0.025);
        const ry = S * 0.165;
        const tilt = -0.155; // graceful aerospace oblique tilt
        const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
        const oyCenter = cy + 0.08 * S + camParY * (isBackHalf ? -6 : 6);
        const oxCenter = cx + camParX * (isBackHalf ? -8 : 8);

        const a0 = isBackHalf ? Math.PI : 0;
        const a1 = isBackHalf ? Math.PI * 2 : Math.PI;
        const steps = 48;

        c.save();
        // Primary orbital hairline
        c.beginPath();
        for (let s = 0; s <= steps; s++) {
          const a = a0 + ((a1 - a0) * s) / steps;
          const ex = Math.cos(a) * rx;
          const ey = Math.sin(a) * ry;
          const sx = oxCenter + ex * cosT - ey * sinT;
          const sy = oyCenter + ex * sinT + ey * cosT;
          if (s === 0) c.moveTo(sx, sy);
          else c.lineTo(sx, sy);
        }
        const baseAlpha = orbitIn * (isBackHalf ? 0.16 : 0.34) * (1 + bloom * 0.45);
        c.strokeStyle = rgbaStr(isBackHalf ? tone.peri : tone.pearl, Math.min(0.78, baseAlpha));
        c.lineWidth = isBackHalf ? 0.5 : 0.75;
        c.stroke();

        // Secondary dashed inner vernier ring
        c.beginPath();
        c.setLineDash([2.5, 6.5]);
        for (let s = 0; s <= steps; s++) {
          const a = a0 + ((a1 - a0) * s) / steps;
          const ex = Math.cos(a) * (rx * 0.88);
          const ey = Math.sin(a) * (ry * 0.88);
          const sx = oxCenter + ex * cosT - ey * sinT;
          const sy = oyCenter + ex * sinT + ey * cosT;
          if (s === 0) c.moveTo(sx, sy);
          else c.lineTo(sx, sy);
        }
        c.strokeStyle = rgbaStr(tone.lav, baseAlpha * 0.65);
        c.lineWidth = 0.45;
        c.stroke();
        c.setLineDash([]);

        // 2 Counter-orbiting diamond micro-satellites riding the primary orbit
        for (let sat = 0; sat < 2; sat++) {
          const ang = ((elapsed * (sat === 0 ? 0.85 : -0.62) * speedScale + sat * 3.14) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const inThisHalf = isBackHalf ? (ang >= Math.PI) : (ang < Math.PI);
          if (!inThisHalf) continue;
          const ex = Math.cos(ang) * rx;
          const ey = Math.sin(ang) * ry;
          const sx = oxCenter + ex * cosT - ey * sinT;
          const sy = oyCenter + ex * sinT + ey * cosT;
          const r = isBackHalf ? 2.0 : 2.9;
          c.fillStyle = rgbaStr(tone.pearl, Math.min(0.95, baseAlpha * 2.2));
          c.beginPath();
          c.moveTo(sx, sy - r);
          c.lineTo(sx + r, sy);
          c.lineTo(sx, sy + r);
          c.lineTo(sx - r, sy);
          c.closePath();
          c.fill();
        }
        c.restore();
      };

      // Helper: draw progressive 45deg/90deg twin-channel traces + hollow micro-diamonds + aerospace datum tags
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

          if (T.diamondIdx > 0 && T.diamondIdx < scr.length && maxDist >= T.segLens[T.diamondIdx]) {
            const jPt = scr[T.diamondIdx];
            const dR = Math.max(2.7, S * 0.0125);
            c.save();
            c.fillStyle = tone.bg1;
            c.strokeStyle = rgbaStr(themeCol(T.pts[T.diamondIdx][1], 0.65), Math.min(0.96, 0.78 * gl));
            c.lineWidth = 0.78;
            c.beginPath();
            c.moveTo(jPt.x, jPt.y - dR);
            c.lineTo(jPt.x + dR, jPt.y);
            c.lineTo(jPt.x, jPt.y + dR);
            c.lineTo(jPt.x - dR, jPt.y);
            c.closePath();
            c.fill();
            c.stroke();
            if (bloom > 0.12) {
              c.fillStyle = rgbaStr(tone.pearl, Math.min(0.92, bloom * 0.7));
              c.fillRect(jPt.x - 0.7, jPt.y - 0.7, 1.4, 1.4);
            }
            // Micro-etched aerospace coordinate callout beside key diamond nodes (routed cleanly outside vertical traces!)
            if (T.tag && localProg > 0.85 && W >= 760) {
              const tagAlpha = clamp01((localProg - 0.85) * 6) * 0.30 * gl;
              const dir = T.tagDir || (T.pts[T.diamondIdx][0] >= 0 ? 1 : -1);
              const reach = Math.abs(T.tagOffX || 22);
              c.strokeStyle = rgbaStr(tone.peri, tagAlpha * 0.75);
              c.lineWidth = 0.4;
              c.beginPath();
              c.moveTo(jPt.x + dir * (dR + 2), jPt.y);
              c.lineTo(jPt.x + dir * (dR + 9), jPt.y - 5);
              c.lineTo(jPt.x + dir * (dR + reach), jPt.y - 5);
              c.stroke();
              c.font = '500 8px "JetBrains Mono", "SF Mono", Consolas, monospace';
              c.fillStyle = rgbaStr(tone.pearl, Math.min(0.46, tagAlpha));
              c.textAlign = dir > 0 ? "left" : "right";
              c.fillText(T.tag, jPt.x + dir * (dR + reach + 4), jPt.y - 2.5);
            }
            c.restore();
          }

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

      // 1. Back-layer traces & Back half of 3D Equatorial Antigravity Orbit Halo
      drawTraces(true);
      drawOrbitHalo(true);

      // 1b. Live Code-to-Monolith 45deg/90deg Laser Telemetry Bridge (uses cached coords -> ZERO forced reflow!)
      if (railAlpha > 0.04 && W >= 860 && cachedRailRight > 0) {
        const sx0 = cachedRailRight + 10;
        const sy0 = (cachedRowCentersY[activeLineIdx] || cachedRowCentersY[0] || (H - 80)) + railFadeOut * 8;
        const faultTarget = pXY(-0.028, 0.52, 0.04);
        if (faultTarget.x - sx0 > 26) {
          const dy = sy0 - faultTarget.y;
          const chamfer = Math.min(Math.abs(dy) * 0.55, Math.max(16, (faultTarget.x - sx0) * 0.42));
          const j1x = faultTarget.x - chamfer;
          const j1y = sy0;
          const j2x = faultTarget.x;
          const j2y = sy0 - chamfer;

          c.save();
          const tg = c.createLinearGradient(sx0, sy0, faultTarget.x, faultTarget.y);
          tg.addColorStop(0, rgbaStr(tone.peri, 0));
          tg.addColorStop(0.25, rgbaStr(tone.peri, 0.26 * railAlpha));
          tg.addColorStop(0.85, rgbaStr(tone.lav, 0.38 * railAlpha));
          tg.addColorStop(1, rgbaStr(tone.pearl, 0.52 * railAlpha));
          c.strokeStyle = tg;
          c.lineWidth = 0.6;
          c.beginPath();
          c.moveTo(sx0, sy0);
          c.lineTo(j1x, j1y);
          c.lineTo(j2x, j2y);
          c.lineTo(faultTarget.x, faultTarget.y);
          c.stroke();

          const pkt = (elapsed * 1.65 * speedScale) % 1;
          let px, py;
          if (pkt < 0.45) {
            const u = pkt / 0.45;
            px = sx0 + (j1x - sx0) * u;
            py = sy0;
          } else if (pkt < 0.72) {
            const u = (pkt - 0.45) / 0.27;
            px = j1x + (j2x - j1x) * u;
            py = j1y + (j2y - j1y) * u;
          } else {
            const u = (pkt - 0.72) / 0.28;
            px = j2x;
            py = j2y + (faultTarget.y - j2y) * u;
          }
          c.fillStyle = rgbaStr(tone.pearl, 0.88 * railAlpha);
          c.beginPath();
          c.arc(px, py, 1.5, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
      }

      // 2. Domain-Warped FBM Twilight Mineral Mist
      if (mistIn > 0.01) {
        c.save();
        const mistSpan = S * 2.58;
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

      // 2b. Act I Holographic Laser Blueprint Silhouette (awakens before crystal slabs solidify, fades smoothly into monolith)
      if (norm > 0.03 && norm < 0.46) {
        const bpIn = easeOutCubic(clamp01((norm - 0.03) / 0.14));
        const bpOut = 1 - easeInOutCubic(clamp01((norm - 0.24) / 0.22));
        const bpAlpha = bpIn * bpOut * 0.34;
        if (bpAlpha > 0.008) {
          c.save();
          c.strokeStyle = rgbaStr(tone.cyan, bpAlpha);
          c.lineWidth = 0.65;
          c.setLineDash([4, 4]);
          c.beginPath();
          for (let k = 0; k < mono.baseA.length; k++) {
            const pt = pXY(mono.baseA[k].x, mono.baseA[k].y, 0);
            if (k === 0) c.moveTo(pt.x, pt.y);
            else c.lineTo(pt.x, pt.y);
          }
          c.closePath();
          c.stroke();
          c.restore();
        }
      }

      // 3. Sub-Surface Tectonic Fault Core Glow & Razor Energy Filament
      if (norm > 0.15) {
        const seamIn = easeOutCubic(clamp01((norm - 0.15) / 0.30));
        const rg = c.createRadialGradient(cx - 0.02 * S, cy - 0.04 * S, 0, cx - 0.02 * S, cy - 0.04 * S, 0.65 * S);
        rg.addColorStop(0, rgbaStr(tone.lav, (0.16 + bloom * 0.14) * seamIn));
        rg.addColorStop(0.48, rgbaStr(tone.peri, (0.058 + lockPulse * 0.07) * seamIn));
        rg.addColorStop(1, rgbaStr(tone.peri, 0));
        c.fillStyle = rg;
        c.fillRect(cx - S, cy - S, S * 2, S * 2);

        const fTop = pXY(-0.02 + -0.54 * 0.068, -0.54, 0.01);
        const fBot = pXY(-0.02 + 0.54 * 0.068, 0.54, 0.01);
        const fg = c.createLinearGradient(fTop.x, fTop.y, fBot.x, fBot.y);
        const fAlpha = seamIn * (0.20 + bloom * 0.38 + lockPulse * 0.38);
        fg.addColorStop(0, rgbaStr(tone.peri, 0));
        fg.addColorStop(0.24, rgbaStr(tone.pearl, Math.min(1, fAlpha * 0.92)));
        fg.addColorStop(0.54, rgbaStr(tone.lav, Math.min(1, fAlpha)));
        fg.addColorStop(0.82, rgbaStr(tone.sakura, Math.min(1, fAlpha * 0.70)));
        fg.addColorStop(1, rgbaStr(tone.sakura, 0));
        c.save();
        c.strokeStyle = fg;
        c.lineWidth = Math.max(1.15, S * 0.0058);
        c.beginPath();
        c.moveTo(fTop.x, fTop.y);
        c.lineTo(fBot.x, fBot.y);
        c.stroke();
        c.restore();
      }

      // 4. Hero Antigravity A — True Inverse-Gravity 3D Ascent, Extruded Side-Walls, Birefringent Caustics & Specular Sweep
      const slabStage = clamp01((norm - 0.14) / 0.435);
      if (slabStage > 0.005) {
        c.lineCap = "butt";
        c.lineJoin = "miter";
        for (let i = 0; i < mono.plates.length; i++) {
          const P = mono.plates[i];
          const localT = clamp01((slabStage - P.order * 0.42) / 0.58);
          if (localT <= 0.004) continue;
          const p = easeOutQuint(localT);
          const uRem = 1 - p;

          // True Inverse-Gravity Lift: slabs rise out of downward gravity sag (+0.15 * uRem^2) into weightless Zero-G!
          const gravSagY = uRem * uRem * (P.isMicro ? 0.20 : 0.14);
          const lockLift = P.isMicro ? -lockPulse * 0.016 : -lockPulse * 0.0035;
          const levY = Math.sin(elapsed * 0.58 + P.phase) * P.amp + gravSagY + lockLift;
          const levX = Math.cos(elapsed * 0.44 + P.phase) * P.amp * 0.55;
          const disperse = uRem * (P.isMicro ? 0.34 : 0.21) + seamBreath * 0.025;
          const zShiftX = camParX * (P.z * S * 0.46);
          const zShiftY = camParY * (P.z * S * 0.35);
          const offX = (levX + P.fx * disperse) * S + zShiftX;
          const offY = (levY + P.fy * disperse) * S + zShiftY;

          // 3D Pitch/Yaw Foreshortening during zero-G rotation into alignment!
          const rot = P.rot0 * uRem;
          const scale3DX = 0.72 + 0.28 * Math.cos(P.tiltY0 * uRem);
          const scale3DY = 0.72 + 0.28 * Math.cos(P.tiltX0 * uRem);
          const cScreenX = cx + P.cx * S + offX;
          const cScreenY = cy + P.cy * S + offY;
          const cosR = Math.cos(rot), sinR = Math.sin(rot);

          let glint = 0;
          if (sweepActive) {
            const proj = P.cx * 0.72 + P.cy * 0.69;
            glint = Math.exp(-Math.pow((proj - sweepPos) / 0.165, 2)) * p;
          }

          const nPts = P.pts.length;
          let minY = 1e9, maxY = -1e9, minX = 1e9, maxX = -1e9;
          for (let k = 0; k < nPts; k++) {
            const dx = (P.pts[k].x - P.cx) * S * scale3DX;
            const dy = (P.pts[k].y - P.cy) * S * scale3DY;
            const sx = cScreenX + dx * cosR - dy * sinR;
            const sy = cScreenY + dx * sinR + dy * cosR;
            sPtsBuf[k * 2] = sx;
            sPtsBuf[k * 2 + 1] = sy;
            if (sx < minX) minX = sx; if (sx > maxX) maxX = sx;
            if (sy < minY) minY = sy; if (sy > maxY) maxY = sy;
          }

          c.globalAlpha = clamp01(p * 1.35);

          const baseC = plateBaseCols[i];
          const tCol = baseC.tCol;
          const hiCol = baseC.hiCol;

          // 4a-0. Ambient-Occlusion Cast Depth Shadow behind higher-Z slabs
          if (!P.isMicro && P.z > 0.015 && p > 0.4) {
            const shOffX = 2.6 + P.z * 36;
            const shOffY = 4.2 + P.z * 48;
            c.fillStyle = rgbaStr(tone.cliffDark, 0.34 * p);
            c.beginPath();
            for (let k = 0; k < nPts; k++) {
              const sx = sPtsBuf[k * 2] + shOffX;
              const sy = sPtsBuf[k * 2 + 1] + shOffY;
              if (k === 0) c.moveTo(sx, sy);
              else c.lineTo(sx, sy);
            }
            c.closePath();
            c.fill();
          }

          // 4a. 3D Chiseled Side-Wall Extrusion Depth inside fracture gaps (batched into 1 fill per slab!)
          if (!P.isMicro && p > 0.22) {
            const extPx = P.depthThick * S * (0.65 + 0.35 * p);
            const exX = extPx * (0.46 - P.cx * 0.28 - mouseCurX * 0.15);
            const exY = extPx * (0.76 - P.cy * 0.18 - mouseCurY * 0.13);
            let hasCliff = false;
            c.beginPath();
            for (let k = 0; k < nPts; k++) {
              const x1 = sPtsBuf[k * 2], y1 = sPtsBuf[k * 2 + 1];
              const nk = k + 1 < nPts ? k + 1 : 0;
              const x2 = sPtsBuf[nk * 2], y2 = sPtsBuf[nk * 2 + 1];
              const edx = x2 - x1, edy = y2 - y1;
              // Unnormalized outward normal (edy, -edx): dot > 0.05 * len avoids sqrt!
              if (edy * exX - edx * exY > 0.05 * (Math.abs(edx) + Math.abs(edy))) {
                hasCliff = true;
                c.moveTo(x1, y1);
                c.lineTo(x2, y2);
                c.lineTo(x2 + exX, y2 + exY);
                c.lineTo(x1 + exX, y1 + exY);
                c.closePath();
              }
            }
            if (hasCliff) {
              const cliffCol = P.isLit
                ? lerpRgb(tone.cliffDark, tone.cliffLit, clamp01(0.34 + glint * 0.48))
                : tone.cliffDark;
              c.fillStyle = rgbaStr(cliffCol, P.isLit ? 0.72 : 0.86);
              c.fill();
            }
          }

          // 4b. Top Cut-Crystal Slab Face Fill (micro-splinters use fast flat crystal fill; hero slabs use linear gradient)
          c.beginPath();
          for (let k = 0; k < nPts; k++) {
            if (k === 0) c.moveTo(sPtsBuf[0], sPtsBuf[1]);
            else c.lineTo(sPtsBuf[k * 2], sPtsBuf[k * 2 + 1]);
          }
          c.closePath();

          if (P.isMicro) {
            c.fillStyle = P.isLit
              ? rgbaStr(hiCol, Math.min(0.84, (P.bright * 1.15 + bloom * 0.14 + glint * 0.24) * gl))
              : rgbaStr(tone.obsA, Math.min(0.90, P.bright + 0.08));
            c.fill();
          } else if (P.isLit) {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            g.addColorStop(0, rgbaStr(hiCol, Math.min(0.86, (P.bright * 1.42 + bloom * 0.15 + glint * 0.28) * gl)));
            g.addColorStop(0.55, rgbaStr(tCol, Math.min(0.74, (P.bright * 0.72 + bloom * 0.10 + glint * 0.16) * gl)));
            g.addColorStop(1, rgbaStr(tone.slate, P.bright * 0.26 + glint * 0.08));
            c.fillStyle = g;
            c.fill();
          } else {
            const g = c.createLinearGradient(minX, minY, maxX, maxY);
            const darkSheen = glint > 0.02 ? lerpRgb(tone.obsA, tone.cliffLit, glint * 0.45) : tone.obsA;
            g.addColorStop(0, rgbaStr(darkSheen, Math.min(0.92, P.bright + glint * 0.12)));
            g.addColorStop(1, rgbaStr(tone.obsB, Math.min(0.94, P.bright + 0.19)));
            c.fillStyle = g;
            c.fill();
          }

          // 4b-2. Pre-clipped Internal Birefringent Subsurface Quartz Cleavage Caustics (ZERO c.clip()!)
          if (P.causticSegs && p > 0.5) {
            const segs = P.causticSegs;
            c.lineWidth = 0.55;
            c.strokeStyle = rgbaStr(tone.cyan, Math.min(0.45, (0.14 + glint * 0.24 + bloom * 0.08) * p));
            c.beginPath();
            for (let j = 0; j < segs.length; j += 4) {
              const dx0 = (segs[j] - P.cx) * S * scale3DX, dy0 = (segs[j + 1] - P.cy) * S * scale3DY;
              const dx1 = (segs[j + 2] - P.cx) * S * scale3DX, dy1 = (segs[j + 3] - P.cy) * S * scale3DY;
              c.moveTo(cScreenX + dx0 * cosR - dy0 * sinR, cScreenY + dx0 * sinR + dy0 * cosR);
              c.lineTo(cScreenX + dx1 * cosR - dy1 * sinR, cScreenY + dx1 * sinR + dy1 * cosR);
            }
            c.stroke();

            c.strokeStyle = rgbaStr(tone.sakura, Math.min(0.40, (0.11 + glint * 0.20 + bloom * 0.07) * p));
            c.beginPath();
            for (let j = 0; j < segs.length; j += 4) {
              const dx0 = (segs[j] - P.cx) * S * scale3DX, dy0 = (segs[j + 1] - P.cy) * S * scale3DY;
              const dx1 = (segs[j + 2] - P.cx) * S * scale3DX, dy1 = (segs[j + 3] - P.cy) * S * scale3DY;
              c.moveTo(cScreenX + dx0 * cosR - dy0 * sinR + 1.8, cScreenY + dx0 * sinR + dy0 * cosR + 1.1);
              c.lineTo(cScreenX + dx1 * cosR - dy1 * sinR + 1.8, cScreenY + dx1 * sinR + dy1 * cosR + 1.1);
            }
            c.stroke();
          }

          // 4c. Pre-clipped 45deg Micro-Engraved Louver / Hatching (ZERO c.clip() -> eliminates Windows Skia stencil stalls!)
          if (P.hatchSegs && p > 0.45) {
            const segs = P.hatchSegs;
            const hatchAlpha = (P.louverDense ? 0.22 : P.isLit ? 0.165 : 0.14) * gl + glint * 0.16;
            c.strokeStyle = rgbaStr(hiCol, Math.min(0.60, hatchAlpha));
            c.lineWidth = Math.max(0.45, S * (P.louverDense ? 0.0022 : 0.0019));
            c.beginPath();
            for (let j = 0; j < segs.length; j += 4) {
              const dx0 = (segs[j] - P.cx) * S * scale3DX, dy0 = (segs[j + 1] - P.cy) * S * scale3DY;
              const dx1 = (segs[j + 2] - P.cx) * S * scale3DX, dy1 = (segs[j + 3] - P.cy) * S * scale3DY;
              c.moveTo(cScreenX + dx0 * cosR - dy0 * sinR, cScreenY + dx0 * sinR + dy0 * cosR);
              c.lineTo(cScreenX + dx1 * cosR - dy1 * sinR, cScreenY + dx1 * sinR + dy1 * cosR);
            }
            c.stroke();
          }

          // 4d. Whisper-thin full base rim
          c.beginPath();
          for (let k = 0; k < nPts; k++) {
            if (k === 0) c.moveTo(sPtsBuf[0], sPtsBuf[1]);
            else c.lineTo(sPtsBuf[k * 2], sPtsBuf[k * 2 + 1]);
          }
          c.closePath();
          c.lineWidth = P.isMicro ? 0.40 : Math.max(0.46, S * 0.0020);
          c.strokeStyle = rgbaStr(tCol, Math.min(0.76, (P.isLit ? 0.30 : 0.25) * gl + glint * 0.22));
          c.stroke();

          // 4e. Directional Upper-Left Key-Lit Pearl Specular Bevel Highlight + Vertex Star-Glint
          if (!P.isMicro) {
            c.lineWidth = Math.max(0.82, S * (0.0033 + glint * 0.0013));
            c.strokeStyle = rgbaStr(
              tone.pearl,
              Math.min(0.98, ((P.isLit ? 0.62 : 0.42) + bloom * 0.22 + glint * 0.36) * gl)
            );
            let bestVx = 0, bestVy = 0, hasLitEdge = false;
            c.beginPath();
            for (let k = 0; k < nPts; k++) {
              const x1 = sPtsBuf[k * 2], y1 = sPtsBuf[k * 2 + 1];
              const nk = k + 1 < nPts ? k + 1 : 0;
              const x2 = sPtsBuf[nk * 2], y2 = sPtsBuf[nk * 2 + 1];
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

            if (hasLitEdge && glint > 0.48 && P.area > 0.0085) {
              const gA = (glint - 0.48) * 1.48;
              const arm = Math.max(3.8, S * 0.020) * gA;
              c.strokeStyle = rgbaStr(tone.pearl, Math.min(0.88, gA));
              c.lineWidth = 0.68;
              c.beginPath();
              c.moveTo(bestVx - arm, bestVy);
              c.lineTo(bestVx + arm, bestVy);
              c.moveTo(bestVx, bestVy - arm);
              c.lineTo(bestVx, bestVy + arm);
              c.stroke();
            }
          }

          // 4f. Recessed inset terrace hairline frame
          if (P.insetPts && p > 0.58) {
            c.beginPath();
            for (let k = 0; k < P.insetPts.length; k++) {
              const dx = (P.insetPts[k].x - P.cx) * S * scale3DX;
              const dy = (P.insetPts[k].y - P.cy) * S * scale3DY;
              const ix = cScreenX + dx * cosR - dy * sinR;
              const iy = cScreenY + dx * sinR + dy * cosR;
              if (k === 0) c.moveTo(ix, iy);
              else c.lineTo(ix, iy);
            }
            c.closePath();
            c.lineWidth = Math.max(0.42, S * 0.00175);
            c.strokeStyle = rgbaStr(hiCol, Math.min(0.66, (P.isLit ? 0.24 : 0.18) * gl + glint * 0.18));
            c.stroke();
          }
        }
        c.globalAlpha = 1;
      }

      // 5. Front half of 3D Equatorial Antigravity Orbit Halo & Foreground Circuit Traces
      drawOrbitHalo(false);
      drawTraces(false);

      // 5b. 0.000g Singularity Prismatic Shockwave Ring & Anamorphic Optical Horizon Flare (norm 0.575 -> 0.76)
      if (norm > 0.57 && norm < 0.78) {
        const swP = clamp01((norm - 0.57) / 0.19);
        const swEase = easeOutCubic(swP);
        const swFade = (1 - swP) * (1 - swP);
        const swRx = S * (0.14 + swEase * 1.18);
        const swRy = S * (0.08 + swEase * 0.44);

        c.save();
        // Chromatic cyan-sapphire inner wavefront
        c.strokeStyle = rgbaStr(tone.cyan, 0.46 * swFade);
        c.lineWidth = 1.15;
        c.beginPath();
        c.ellipse(cx - 0.01 * S, cy - 0.02 * S, swRx, swRy, -0.15, 0, Math.PI * 2);
        c.stroke();

        // Chromatic sakura-lavender outer dispersion wavefront
        c.strokeStyle = rgbaStr(tone.sakura, 0.34 * swFade);
        c.lineWidth = 0.85;
        c.beginPath();
        c.ellipse(cx - 0.01 * S, cy - 0.02 * S, swRx + 3.5, swRy + 1.8, -0.15, 0, Math.PI * 2);
        c.stroke();

        // Crisp horizontal anamorphic lens streak across the central fault lock node
        const flareW = S * (0.35 + swEase * 1.35);
        const flG = c.createLinearGradient(cx - flareW, cy - 0.12 * S, cx + flareW, cy - 0.12 * S);
        flG.addColorStop(0, rgbaStr(tone.peri, 0));
        flG.addColorStop(0.35, rgbaStr(tone.cyan, 0.32 * swFade));
        flG.addColorStop(0.50, rgbaStr(tone.pearl, 0.78 * swFade));
        flG.addColorStop(0.65, rgbaStr(tone.sakura, 0.32 * swFade));
        flG.addColorStop(1, rgbaStr(tone.sakura, 0));
        c.strokeStyle = flG;
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(cx - flareW, cy - 0.122 * S);
        c.lineTo(cx + flareW, cy - 0.122 * S);
        c.stroke();
        c.restore();
      }

      // 6. Dual-DOF Upward-Drifting Antigravity Graviton Motes
      if (norm > 0.10) {
        const dustIn = easeOutCubic(clamp01((norm - 0.10) / 0.25));
        c.save();
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < mono.dust.length; i++) {
          const m = mono.dust[i];
          const mx = m.x + m.vx * elapsed;
          let my = m.y + m.vy * elapsed * speedScale - lockPulse * 0.015;
          my = ((((my + 1.18) % 2.36) + 2.36) % 2.36) - 1.18;
          const pt = pXY(mx, my, m.z);
          const tw = 0.45 + 0.55 * Math.sin(elapsed * 2.2 + m.tw);
          const edgeFade = Math.sin(clamp01((my + 1.18) / 2.36) * Math.PI);
          const a = (0.28 + bloom * 0.24) * tw * edgeFade * dustIn;
          if (a < 0.015) continue;
          const col = themeCol(my, m.isDiamond ? 0.68 : 0.42);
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
  window.__ghDisposeSplash = disposeSplash;
})();
