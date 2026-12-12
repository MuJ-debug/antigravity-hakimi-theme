// Antigravity Hakimi Starlight — 5.4s Live-Coding Choreography Splash Engine (AAA Studio Cut)
// Cross-platform (macOS / Windows / Linux) 60-120fps GPU-friendly Canvas 2D + crisp frosted IDE choreography.
// Zero per-frame Canvas blur filters -> locked silky 60fps even on Windows integrated GPUs & 125%/150% DPI scaling.
(function installAntigravityHakimiSplash() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const OVERLAY_ID = "gh-splash-overlay";
  const STYLE_ID = "gh-splash-style";

  const PALETTES = {
    crystal: {
      bgA: "#060b1c",
      bgB: "#0f1a3c",
      bgC: "#231438",
      cool: "#8ab8ff",
      coolRgb: "138, 184, 255",
      gold: "#f4d898",
      goldRgb: "244, 216, 152",
      warm: "#f5a6d8",
      warmRgb: "245, 166, 216",
      mint: "#6ee7b7",
      mintRgb: "110, 231, 183",
      label: "CRYSTAL GLASS",
    },
    velvet: {
      bgA: "#050714",
      bgB: "#111532",
      bgC: "#20122e",
      cool: "#a6bcf4",
      coolRgb: "166, 188, 244",
      gold: "#f8dea2",
      goldRgb: "248, 222, 162",
      warm: "#e8a6d0",
      warmRgb: "232, 166, 208",
      mint: "#6ee7b7",
      mintRgb: "110, 231, 183",
      label: "VELVET SILK",
    },
    aurora: {
      bgA: "#070c22",
      bgB: "#152354",
      bgC: "#35174c",
      cool: "#7cd0ff",
      coolRgb: "124, 208, 255",
      gold: "#ffe4a8",
      goldRgb: "255, 228, 168",
      warm: "#ff9ee2",
      warmRgb: "255, 158, 226",
      mint: "#6ee7b7",
      mintRgb: "110, 231, 183",
      label: "AURORA PRISM",
    },
  };

  const SKIP_HINTS = {
    "zh-CN": "点击或按 ESC 跳过",
    "zh-TW": "點擊或按 ESC 跳過",
    en: "CLICK OR PRESS ESC TO SKIP",
    ja: "クリックまたは ESC でスキップ",
    ko: "클릭 또는 ESC로 건너뛰기",
  };

  let activeDestroy = null;

  function detectOsLabel() {
    const ua = String(navigator.userAgent || "");
    const pf = String(navigator.platform || "");
    if (/Win/i.test(pf) || /Windows/i.test(ua)) return "WINDOWS";
    if (/Mac/i.test(pf) || /Macintosh/i.test(ua)) return "MACOS";
    return "LINUX";
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function easeOutCubic(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u;
  }

  function easeOutExpo(t) {
    const x = clamp01(t);
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  function easeInOutCubic(t) {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function drawFourPointStar(ctx, x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.22;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Smooth cubic-bezier parametric Antigravity sweeping arch (matches official rounded arch silhouette!)
  // Returns 24 chiseled crystal facets + 4-facet floating diamond core prism = 28 facets total!
  function buildCurvedArchFacets() {
    const leftOuter = [
      [-0.84, 0.80],
      [-0.68, 0.44],
      [-0.50, 0.04],
      [-0.34, -0.34],
      [-0.18, -0.66],
      [-0.06, -0.83],
      [0.0, -0.88],
    ];
    const leftInner = [
      [-0.52, 0.78],
      [-0.39, 0.46],
      [-0.25, 0.12],
      [-0.14, -0.18],
      [-0.06, -0.40],
      [-0.02, -0.50],
      [0.0, -0.52],
    ];
    const rightOuter = leftOuter.map(([x, y]) => [-x, y]);
    const rightInner = leftInner.map(([x, y]) => [-x, y]);

    const facets = [];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    function addQuad(p0, p1, p2, p3, side, bandIdx) {
      // Alternate diagonal split for genuine cut-quartz crystal triangulation
      const tris = bandIdx % 2 === 0 ? [[p0, p1, p2], [p0, p2, p3]] : [[p0, p1, p3], [p1, p2, p3]];
      for (let ti = 0; ti < tris.length; ti++) {
        const pts = tris[ti];
        const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
        const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
        const ang = Math.atan2(cy, cx) + (rand() - 0.5) * 0.65;
        const dist = 1.75 + rand() * 1.45;
        // Compute recessed terrace inset polygon (inner facet step for authentic Arknights quartz depth!)
        const inset = pts.map(([px, py]) => [cx + (px - cx) * 0.64, cy + (py - cy) * 0.64]);
        facets.push({
          pts,
          inset,
          cx,
          cy,
          side,
          band: bandIdx,
          sub: ti,
          ox: cx + Math.cos(ang) * dist,
          oy: cy + Math.sin(ang) * dist + 0.35,
          rot0: (rand() - 0.5) * 2.5,
          delay: 1.00 + bandIdx * 0.068 + ti * 0.032 + (side === "R" ? 0.045 : 0),
          lit: side === "L" ? (ti === 0 ? 0.96 : 0.72) : ti === 0 ? 0.44 : 0.24,
          hasInset: (bandIdx + ti) % 2 === 0,
        });
      }
    }

    // 6 curved bands per arm -> 24 faceted crystal slabs
    for (let i = 0; i < 6; i++) {
      addQuad(leftOuter[i], leftOuter[i + 1], leftInner[i + 1], leftInner[i], "L", i);
      addQuad(rightOuter[i], rightOuter[i + 1], rightInner[i + 1], rightInner[i], "R", i);
    }

    // Floating 4-facet Starlight Diamond Keystone suspended beneath the apex (y = -0.18)
    const kc = [0, -0.16];
    const kt = [0, -0.35];
    const kr = [0.16, -0.16];
    const kb = [0, 0.03];
    const kl = [-0.16, -0.16];
    const coreTris = [
      [kc, kt, kl, 0.98, -1.2, -1.3, 1.48],
      [kc, kt, kr, 0.84, 1.2, -1.3, 1.52],
      [kc, kb, kl, 0.76, -1.2, 0.8, 1.56],
      [kc, kb, kr, 0.62, 1.2, 0.8, 1.60],
    ];
    for (let i = 0; i < coreTris.length; i++) {
      const [a, b, c, lit, ox, oy, delay] = coreTris[i];
      const pts = [a, b, c];
      const cx = (a[0] + b[0] + c[0]) / 3;
      const cy = (a[1] + b[1] + c[1]) / 3;
      facets.push({
        pts,
        inset: pts.map(([px, py]) => [cx + (px - cx) * 0.58, cy + (py - cy) * 0.58]),
        cx,
        cy,
        side: "C",
        band: 6,
        sub: i,
        ox,
        oy,
        rot0: (i % 2 === 0 ? -1 : 1) * 1.8,
        delay,
        lit,
        hasInset: false,
      });
    }

    return facets;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLine(raw) {
    const trimmed = raw.trimStart();
    if (trimmed.startsWith("//")) {
      return `<span class="ghs-cm">${escapeHtml(raw)}</span>`;
    }
    const tokens = [];
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b(?:import|from|const|await|export|default)\b)|(\b(?:Field|Crystal|TwinStar)\b)|(\b(?:invert|fracture|awaken|ignite)\b)|(-?\d+(?:\.\d+)?)/g;
    let last = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) tokens.push(escapeHtml(raw.slice(last, m.index)));
      if (m[1]) tokens.push(`<span class="ghs-cm">${escapeHtml(m[1])}</span>`);
      else if (m[2]) tokens.push(`<span class="ghs-str">${escapeHtml(m[2])}</span>`);
      else if (m[3]) tokens.push(`<span class="ghs-kw">${escapeHtml(m[3])}</span>`);
      else if (m[4]) tokens.push(`<span class="ghs-ty">${escapeHtml(m[4])}</span>`);
      else if (m[5]) tokens.push(`<span class="ghs-fn">${escapeHtml(m[5])}</span>`);
      else if (m[6]) tokens.push(`<span class="ghs-num">${escapeHtml(m[6])}</span>`);
      last = re.lastIndex;
    }
    if (last < raw.length) tokens.push(escapeHtml(raw.slice(last)));
    return tokens.join("");
  }

  function createSplashSynth(enabled) {
    if (!enabled) return { tick() {}, pulse() {}, chord() {}, close() {} };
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
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];
    let idx = 0;
    return {
      tick(gain = 0.011) {
        const ctx = ensure();
        if (!ctx) return;
        try {
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(scale[idx++ % scale.length] * 1.5, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(gain, t + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.06);
        } catch {}
      },
      pulse(freq = 880, gain = 0.015) {
        const ctx = ensure();
        if (!ctx) return;
        try {
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t + 0.14);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(gain, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.20);
        } catch {}
      },
      chord(freqs, dur = 0.80, gain = 0.018) {
        const ctx = ensure();
        if (!ctx) return;
        try {
          const t = ctx.currentTime;
          freqs.forEach((f, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = i % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(f, t + i * 0.032);
            g.gain.setValueAtTime(0.0001, t + i * 0.032);
            g.gain.linearRampToValueAtTime(gain, t + i * 0.032 + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.032 + dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(t + i * 0.032);
            osc.stop(t + i * 0.032 + dur + 0.04);
          });
        } catch {}
      },
      close() {
        try {
          if (ac && ac.state !== "closed") ac.close().catch(() => {});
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

    const presetName = PALETTES[opts.preset]
      ? opts.preset
      : PALETTES[document.documentElement.dataset.ghPreset]
        ? document.documentElement.dataset.ghPreset
        : "crystal";
    const pal = PALETTES[presetName];
    const lang = String(opts.language || "zh-CN");
    const version = String(opts.version || "10.74");
    const port = Number(opts.port) || 19829;
    const soundEnabled = opts.soundEnabled !== false;
    const osLabel = detectOsLabel();
    const skipHint = SKIP_HINTS[lang] || SKIP_HINTS["zh-CN"];
    const subtitle = `HAKIMI STARLIGHT · LIVE CODING KERNEL · v${version}`;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @keyframes ghsTopSheen {
        0% { background-position: -140% 0; }
        100% { background-position: 240% 0; }
      }
      @keyframes ghsWordSheen {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }
      #${OVERLAY_ID} {
        position: fixed;
        inset: 0;
        z-index: 2147483640;
        overflow: hidden;
        user-select: none;
        -webkit-user-select: none;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", sans-serif;
        background:
          radial-gradient(ellipse 88% 74% at 18% 16%, rgba(${pal.coolRgb}, 0.17), transparent 60%),
          radial-gradient(ellipse 82% 72% at 84% 86%, rgba(${pal.warmRgb}, 0.17), transparent 62%),
          radial-gradient(ellipse 64% 58% at 50% 45%, rgba(${pal.goldRgb}, 0.085), transparent 66%),
          linear-gradient(148deg, ${pal.bgA} 0%, ${pal.bgB} 52%, ${pal.bgC} 100%);
        -webkit-backdrop-filter: blur(22px) saturate(165%);
        backdrop-filter: blur(22px) saturate(165%);
        opacity: 1;
        transform: scale(1);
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
      #${OVERLAY_ID} .ghs-corner {
        position: absolute;
        width: 16px;
        height: 16px;
        pointer-events: none;
        border-color: rgba(${pal.coolRgb}, 0.42);
        border-style: solid;
        border-width: 0;
      }
      #${OVERLAY_ID} .ghs-c-tl { top: 14px; left: 16px; border-top-width: 1.5px; border-left-width: 1.5px; }
      #${OVERLAY_ID} .ghs-c-tr { top: 14px; right: 16px; border-top-width: 1.5px; border-right-width: 1.5px; }
      #${OVERLAY_ID} .ghs-c-bl { bottom: 14px; left: 16px; border-bottom-width: 1.5px; border-left-width: 1.5px; }
      #${OVERLAY_ID} .ghs-c-br { bottom: 14px; right: 16px; border-bottom-width: 1.5px; border-right-width: 1.5px; }

      #${OVERLAY_ID} .ghs-hud-top {
        position: absolute;
        top: 22px;
        left: 34px;
        right: 34px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 11px;
        letter-spacing: 0.14em;
        color: rgba(218, 232, 255, 0.78);
        pointer-events: none;
      }
      #${OVERLAY_ID} .ghs-hud-tag {
        display: inline-flex;
        align-items: center;
        gap: 9px;
      }
      #${OVERLAY_ID} .ghs-dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: ${pal.cool};
        box-shadow: 0 0 10px ${pal.cool};
      }
      #${OVERLAY_ID} .ghs-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 11px;
        margin-left: 6px;
      }
      #${OVERLAY_ID} .ghs-eq i {
        display: block;
        width: 2px;
        height: 4px;
        border-radius: 1px;
        background: linear-gradient(180deg, ${pal.gold}, ${pal.cool});
        transition: height 80ms linear;
      }

      #${OVERLAY_ID} .ghs-code-pane {
        position: absolute;
        left: clamp(22px, 4.8vw, 84px);
        top: 50%;
        transform: translateY(-51%) translateX(-18px);
        width: min(518px, calc(51vw - 24px));
        border-radius: 16px;
        background:
          linear-gradient(180deg, rgba(228, 238, 255, 0.085) 0%, transparent 26%),
          linear-gradient(135deg, rgba(12, 22, 54, 0.80) 0%, rgba(22, 18, 50, 0.78) 58%, rgba(42, 17, 52, 0.76) 100%);
        border: 1px solid rgba(210, 226, 255, 0.25);
        box-shadow:
          0 24px 68px rgba(3, 5, 20, 0.66),
          0 0 0 1px rgba(${pal.coolRgb}, 0.12),
          inset 0 1px 0 rgba(236, 244, 255, 0.28);
        -webkit-backdrop-filter: blur(20px) saturate(175%);
        backdrop-filter: blur(20px) saturate(175%);
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        will-change: opacity, transform;
      }
      #${OVERLAY_ID} .ghs-code-pane::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1.5px;
        background: linear-gradient(90deg, transparent 0%, ${pal.cool} 32%, ${pal.gold} 50%, ${pal.warm} 68%, transparent 100%);
        background-size: 55% 100%;
        background-repeat: no-repeat;
        animation: ghsTopSheen 2.4s ease-in-out infinite;
      }
      #${OVERLAY_ID} .ghs-code-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid rgba(210, 224, 255, 0.12);
        background: linear-gradient(90deg, rgba(${pal.coolRgb}, 0.13), rgba(${pal.goldRgb}, 0.07), rgba(${pal.warmRgb}, 0.10));
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 11px;
        color: rgba(230, 240, 255, 0.90);
      }
      #${OVERLAY_ID} .ghs-lights {
        display: inline-flex;
        gap: 6px;
        align-items: center;
      }
      #${OVERLAY_ID} .ghs-lights i {
        display: block;
        width: 8px;
        height: 8px;
        border-radius: 999px;
      }
      #${OVERLAY_ID} .ghs-code-body {
        padding: 12px 14px 10px;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: clamp(10.2px, 0.96vw, 12.1px);
        line-height: 1.72;
        color: #e8f0ff;
        min-height: 222px;
      }
      #${OVERLAY_ID} .ghs-line {
        display: flex;
        align-items: baseline;
        gap: 10px;
        padding: 0 6px;
        border-radius: 5px;
        white-space: pre;
        overflow: hidden;
        border-left: 2px solid transparent;
      }
      #${OVERLAY_ID} .ghs-line.active {
        background: linear-gradient(90deg, rgba(${pal.coolRgb}, 0.16), rgba(${pal.warmRgb}, 0.04));
        border-left-color: ${pal.gold};
      }
      #${OVERLAY_ID} .ghs-ln {
        width: 18px;
        text-align: right;
        color: rgba(164, 184, 224, 0.36);
        font-size: 10.5px;
        flex: none;
      }
      #${OVERLAY_ID} .ghs-txt {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${OVERLAY_ID} .ghs-badge {
        flex: none;
        font-size: 9.6px;
        padding: 0.5px 6.5px;
        border-radius: 999px;
        color: ${pal.mint};
        background: rgba(${pal.mintRgb}, 0.14);
        border: 1px solid rgba(${pal.mintRgb}, 0.36);
        letter-spacing: 0.03em;
      }
      #${OVERLAY_ID} .ghs-caret {
        display: inline-block;
        width: 7px;
        height: 13px;
        margin-left: 2px;
        vertical-align: -2px;
        border-radius: 1.5px;
        background: ${pal.gold};
        box-shadow: 0 0 12px ${pal.gold};
      }
      #${OVERLAY_ID} .ghs-cm { color: rgba(154, 174, 218, 0.56); font-style: italic; }
      #${OVERLAY_ID} .ghs-kw { color: ${pal.warm}; font-weight: 500; }
      #${OVERLAY_ID} .ghs-ty { color: ${pal.gold}; font-weight: 500; }
      #${OVERLAY_ID} .ghs-fn { color: ${pal.cool}; }
      #${OVERLAY_ID} .ghs-str { color: ${pal.mint}; }
      #${OVERLAY_ID} .ghs-num { color: #fde68a; }
      #${OVERLAY_ID} .ghs-term {
        padding: 9px 14px 11px;
        border-top: 1px solid rgba(210, 224, 255, 0.12);
        background: rgba(5, 8, 22, 0.58);
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 10.3px;
        color: rgba(206, 222, 255, 0.84);
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      #${OVERLAY_ID} .ghs-term-log {
        font-size: 9.8px;
        color: rgba(164, 188, 232, 0.62);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${OVERLAY_ID} .ghs-bar-track {
        height: 3.5px;
        border-radius: 999px;
        background: rgba(204, 220, 255, 0.12);
        overflow: hidden;
      }
      #${OVERLAY_ID} .ghs-bar-fill {
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: linear-gradient(90deg, ${pal.cool} 0%, ${pal.gold} 52%, ${pal.warm} 100%);
        box-shadow: 0 0 12px rgba(${pal.coolRgb}, 0.72);
      }

      #${OVERLAY_ID} .ghs-title-wrap {
        position: absolute;
        left: 50%;
        top: 68%;
        transform: translate(-50%, -50%);
        text-align: center;
        pointer-events: none;
        opacity: 0;
        will-change: opacity, transform;
        width: min(92vw, 780px);
      }
      #${OVERLAY_ID} .ghs-wordmark {
        font-size: clamp(26px, 4.3vw, 48px);
        font-weight: 600;
        letter-spacing: 0.38em;
        padding-left: 0.38em;
        background: linear-gradient(100deg, #ffffff 0%, ${pal.cool} 28%, ${pal.gold} 52%, ${pal.warm} 76%, #ffffff 100%);
        background-size: 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: ghsWordSheen 3.2s linear infinite;
        filter: drop-shadow(0 0 26px rgba(${pal.coolRgb}, 0.45));
      }
      #${OVERLAY_ID} .ghs-rule {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin: 10px auto 8px;
        width: 0px;
        overflow: hidden;
        opacity: 0.85;
      }
      #${OVERLAY_ID} .ghs-rule-line {
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(${pal.coolRgb}, 0.65), rgba(${pal.goldRgb}, 0.75), rgba(${pal.warmRgb}, 0.65), transparent);
      }
      #${OVERLAY_ID} .ghs-rule-star {
        color: ${pal.gold};
        font-size: 11px;
        text-shadow: 0 0 10px ${pal.gold};
      }
      #${OVERLAY_ID} .ghs-sub {
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: clamp(10px, 1.05vw, 11.8px);
        letter-spacing: 0.24em;
        padding-left: 0.24em;
        color: rgba(226, 236, 255, 0.82);
      }
      #${OVERLAY_ID} .ghs-footer {
        position: absolute;
        left: 34px;
        right: 34px;
        bottom: 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, ui-monospace, Menlo, monospace;
        font-size: 10.5px;
        letter-spacing: 0.14em;
        color: rgba(196, 212, 248, 0.60);
        pointer-events: none;
      }
      @media (max-width: 860px) {
        #${OVERLAY_ID} .ghs-code-pane {
          left: 50%;
          top: 58%;
          transform: translate(-50%, -50%);
          width: min(468px, calc(100vw - 36px));
        }
        #${OVERLAY_ID} .ghs-code-body {
          font-size: 10.8px;
          min-height: 192px;
        }
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    const root = document.createElement("div");
    root.id = OVERLAY_ID;
    root.setAttribute("role", "presentation");
    root.innerHTML = `
      <canvas id="gh-splash-canvas"></canvas>
      <div class="ghs-corner ghs-c-tl"></div>
      <div class="ghs-corner ghs-c-tr"></div>
      <div class="ghs-corner ghs-c-bl"></div>
      <div class="ghs-corner ghs-c-br"></div>
      <div class="ghs-hud-top">
        <span class="ghs-hud-tag">
          <span class="ghs-dot"></span>
          <span>SYS.BOOT // ANTIGRAVITY::HAKIMI</span>
          <span class="ghs-eq" id="ghs-eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
        </span>
        <span id="ghs-hud-right">${osLabel} · ${pal.label} · T+0.00s</span>
      </div>
      <div class="ghs-code-pane" id="ghs-code-pane">
        <div class="ghs-code-head">
          <span class="ghs-lights">
            <i style="background:${pal.warm};box-shadow:0 0 6px ${pal.warm};"></i>
            <i style="background:${pal.gold};box-shadow:0 0 6px ${pal.gold};"></i>
            <i style="background:${pal.cool};box-shadow:0 0 6px ${pal.cool};"></i>
          </span>
          <span>antigravity.boot.ts</span>
          <span style="color:${pal.mint};font-size:10px;">TSX · SHADER v${escapeHtml(version)}</span>
        </div>
        <div class="ghs-code-body" id="ghs-code-body"></div>
        <div class="ghs-term">
          <div class="ghs-term-log" id="ghs-term-prev">› [00.00s] kernel.init() → starlight runtime attached</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span id="ghs-term-msg">› bootstrapping starlight visual kernel...</span>
            <span id="ghs-term-pct" style="color:${pal.gold};font-variant-numeric:tabular-nums;">0%</span>
          </div>
          <div class="ghs-bar-track"><div class="ghs-bar-fill" id="ghs-bar-fill"></div></div>
        </div>
      </div>
      <div class="ghs-title-wrap" id="ghs-title-wrap">
        <div class="ghs-wordmark" id="ghs-wordmark">ANTIGRAVITY</div>
        <div class="ghs-rule" id="ghs-rule"><span class="ghs-rule-line"></span><span class="ghs-rule-star">✦</span><span class="ghs-rule-line"></span></div>
        <div class="ghs-sub">${escapeHtml(subtitle)}</div>
      </div>
      <div class="ghs-footer">
        <span id="ghs-foot-left">GRAVITY: +9.81 m/s² · PIPELINE: INIT</span>
        <span>${escapeHtml(skipHint)}</span>
      </div>
    `;
    (document.body || document.documentElement).appendChild(root);

    const canvas = root.querySelector("#gh-splash-canvas");
    const ctx = canvas.getContext("2d", { alpha: true });
    const hudRight = root.querySelector("#ghs-hud-right");
    const eqBars = [...root.querySelectorAll("#ghs-eq i")];
    const codePane = root.querySelector("#ghs-code-pane");
    const codeBody = root.querySelector("#ghs-code-body");
    const termPrev = root.querySelector("#ghs-term-prev");
    const termMsg = root.querySelector("#ghs-term-msg");
    const termPct = root.querySelector("#ghs-term-pct");
    const barFill = root.querySelector("#ghs-bar-fill");
    const titleWrap = root.querySelector("#ghs-title-wrap");
    const wordmarkEl = root.querySelector("#ghs-wordmark");
    const ruleEl = root.querySelector("#ghs-rule");
    const footLeft = root.querySelector("#ghs-foot-left");

    const hakimiImg = new Image();
    let hakimiReady = false;
    hakimiImg.onload = () => { hakimiReady = hakimiImg.naturalWidth > 0; };
    hakimiImg.src = `http://127.0.0.1:${port}/sheets/rest.png`;

    // 10 choreographed code lines — zero ellipsis truncation, with live data-pulse triggers!
    const CODE_SCRIPT = [
      { start: 0.06, end: 0.28, text: "// antigravity.boot.ts — starlight kernel", badge: "", pulse: false },
      { start: 0.28, end: 0.56, text: 'import { Field, Crystal, TwinStar } from "@agy/core";', badge: "", pulse: false },
      { start: 0.60, end: 0.96, text: 'await Field.invert({ g: -9.81, mode: "zero-g" });', badge: "✓ 0.3ms", pulse: "cool" },
      { start: 1.02, end: 1.24, text: 'const arch = Crystal.fracture("ANTIGRAVITY", {', badge: "", pulse: false },
      { start: 1.24, end: 1.50, text: `  facets: 28, bevel: "quartz", preset: "${presetName}"`, badge: "", pulse: false },
      { start: 1.50, end: 1.66, text: "});", badge: "✓ 28 facets", pulse: "gold" },
      { start: 1.78, end: 2.04, text: "const hakimi = await TwinStar.awaken({", badge: "", pulse: false },
      { start: 2.04, end: 2.36, text: '  eyes: ["#f472b6", "#fbbf24"], fps: 120', badge: "", pulse: false },
      { start: 2.36, end: 2.52, text: "});", badge: "✓ linked", pulse: "warm" },
      { start: 2.60, end: 2.92, text: "export default hakimi.ignite(arch);", badge: "✦ READY", pulse: "ignite" },
    ];

    const lineEls = CODE_SCRIPT.map((_, i) => {
      const row = document.createElement("div");
      row.className = "ghs-line";
      row.style.opacity = "0";
      row.innerHTML = `<span class="ghs-ln">${String(i + 1).padStart(2, "0")}</span><span class="ghs-txt"></span>`;
      codeBody.appendChild(row);
      return { row, txt: row.querySelector(".ghs-txt"), lastChars: -1, badgeAdded: false, pulsed: false };
    });

    const facets = buildCurvedArchFacets();
    const WORD_TARGET = "ANTIGRAVITY";
    const DECODE_GLYPHS = "Λ0X7✦◈ΣΩ94";

    // Ambient star-dust, floating code glyphs, & depth crystal splinters
    const GLYPHS = ["{ }", "λ", "=>", "✦", "0xA9", "::", "<T>", "∑", "[]", "◈", "ΔG"];
    const motes = [];
    for (let i = 0; i < 84; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.016,
        vy: -(0.022 + Math.random() * 0.088),
        r: 0.9 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        kind: i < 16 ? "glyph" : i < 36 ? "star" : i < 46 ? "shard" : "dot",
        glyph: GLYPHS[i % GLYPHS.length],
        col: i % 3 === 0 ? pal.cool : i % 3 === 1 ? pal.gold : pal.warm,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.9,
      });
    }

    // Fiber-optic AST execution pulses shooting from completed code lines into the crystal emblem!
    const dataPulses = [];
    // Ignition radial spark burst particles
    const sparks = [];
    let sparksSpawned = false;
    // Twin-star trails (stored with depth sign z > 0 front, z < 0 back!)
    const trailPink = [];
    const trailGold = [];

    const synth = createSplashSynth(soundEnabled);
    let viewW = 1280;
    let viewH = 720;
    let curDpr = 1;
    const syncSize = () => {
      curDpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = Math.max(320, window.innerWidth || 1280);
      viewH = Math.max(240, window.innerHeight || 720);
      canvas.width = Math.round(viewW * curDpr);
      canvas.height = Math.round(viewH * curDpr);
      ctx.setTransform(curDpr, 0, 0, curDpr, 0, 0);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    const TOTAL_DUR = 5.35;
    const DISSOLVE_AT = 4.55;
    const startPerf = performance.now();
    let skipAt = -1;
    let rafId = 0;
    let destroyed = false;
    let lastTickSoundAt = -1;
    let playedInvertSfx = false;
    let playedLockSfx = false;
    let playedIgniteSfx = false;
    let lastWordRendered = "";

    const triggerSkip = () => {
      if (skipAt >= 0) return;
      skipAt = (performance.now() - startPerf) / 1000;
      root.style.pointerEvents = "none";
    };
    const onKeyDown = (ev) => {
      if (ev.key === "Escape" || ev.key === " " || ev.key === "Enter") {
        ev.preventDefault();
        ev.stopPropagation();
        triggerSkip();
      }
    };
    const onClick = (ev) => {
      ev.stopPropagation();
      triggerSkip();
    };
    root.addEventListener("pointerdown", onClick, true);
    window.addEventListener("keydown", onKeyDown, true);

    const destroy = () => {
      if (destroyed) return;
      destroyed = true;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("keydown", onKeyDown, true);
      root.removeEventListener("pointerdown", onClick, true);
      synth.close();
      try { canvas.width = 0; canvas.height = 0; } catch {}
      root.remove();
      style.remove();
      if (activeDestroy === destroy) activeDestroy = null;
    };
    activeDestroy = destroy;

    function spawnCodeDataPulse(lineIdx, kind, nowSec, targetX, targetY) {
      try {
        const rect = lineEls[lineIdx]?.row?.getBoundingClientRect();
        const sx = rect && rect.width > 0 ? rect.right - 12 : viewW * 0.42;
        const sy = rect && rect.height > 0 ? rect.top + rect.height / 2 : viewH * 0.48;
        const col = kind === "gold" ? pal.gold : kind === "warm" ? pal.warm : kind === "ignite" ? "#ffffff" : pal.cool;
        const colRgb = kind === "gold" ? pal.goldRgb : kind === "warm" ? pal.warmRgb : kind === "ignite" ? pal.goldRgb : pal.coolRgb;
        dataPulses.push({
          sx,
          sy,
          tx: targetX,
          ty: targetY,
          mx: (sx + targetX) * 0.5,
          my: Math.min(sy, targetY) - 42 - (lineIdx % 3) * 18,
          start: nowSec,
          dur: kind === "ignite" ? 0.34 : 0.48,
          col,
          colRgb,
        });
        synth.pulse(kind === "gold" ? 784 : kind === "warm" ? 988 : 660, 0.013);
      } catch {}
    }

    function drawTwinStarHalf(wantFront, cx, cy, baseR, t, rx, ry, cT, sT, ang1, ang2, pPink, pGold) {
      const drawTrailHalf = (arr, colRgb) => {
        if (arr.length < 2) return;
        ctx.save();
        ctx.lineCap = "round";
        for (let k = 1; k < arr.length; k++) {
          const isFront = arr[k].z >= 0;
          if (isFront !== wantFront) continue;
          const frac = k / arr.length;
          ctx.strokeStyle = `rgba(${colRgb}, ${(frac * (wantFront ? 0.72 : 0.36)).toFixed(3)})`;
          ctx.lineWidth = (wantFront ? 1.2 : 0.8) + frac * (wantFront ? 2.8 : 1.6);
          ctx.beginPath();
          ctx.moveTo(arr[k - 1].x, arr[k - 1].y);
          ctx.lineTo(arr[k].x, arr[k].y);
          ctx.stroke();
        }
        ctx.restore();
      };
      drawTrailHalf(trailPink, "244, 114, 182");
      drawTrailHalf(trailGold, "251, 191, 36");

      ctx.save();
      if ((pPink.z >= 0) === wantFront) {
        ctx.globalAlpha = wantFront ? 1.0 : 0.65;
        ctx.shadowBlur = wantFront ? 18 : 8;
        ctx.shadowColor = "#f472b6";
        ctx.fillStyle = "#fbcfe8";
        drawFourPointStar(ctx, pPink.x, pPink.y, wantFront ? 9.6 : 7.0, t * 3.0);
      }
      if ((pGold.z >= 0) === wantFront) {
        ctx.globalAlpha = wantFront ? 1.0 : 0.65;
        ctx.shadowBlur = wantFront ? 18 : 8;
        ctx.shadowColor = "#fbbf24";
        ctx.fillStyle = "#fef08a";
        drawFourPointStar(ctx, pGold.x, pGold.y, wantFront ? 9.6 : 7.0, -t * 3.0);
      }
      ctx.restore();
    }

    function renderFrame(nowPerf) {
      if (destroyed) return;
      const t = (nowPerf - startPerf) / 1000;

      // Fast skip (300ms) or smooth Act 5 crystalline dissolve (4.55s -> 5.35s)
      let masterAlpha = 1;
      let masterScale = 1;
      let blurPx = 22;
      if (skipAt >= 0) {
        const sp = clamp01((t - skipAt) / 0.30);
        masterAlpha = 1 - easeOutCubic(sp);
        masterScale = 1 + 0.028 * sp;
        blurPx = 22 * (1 - sp);
        if (sp >= 1) { destroy(); return; }
      } else if (t >= DISSOLVE_AT) {
        root.style.pointerEvents = "none";
        const dp = clamp01((t - DISSOLVE_AT) / (TOTAL_DUR - DISSOLVE_AT));
        masterAlpha = 1 - easeInOutCubic(dp);
        masterScale = 1 + 0.038 * easeOutCubic(dp);
        blurPx = 22 * (1 - dp);
        if (dp >= 1) { destroy(); return; }
      }

      root.style.opacity = masterAlpha.toFixed(3);
      root.style.transform = `scale(${masterScale.toFixed(4)})`;
      root.style.backdropFilter = `blur(${blurPx.toFixed(1)}px) saturate(165%)`;
      root.style.webkitBackdropFilter = `blur(${blurPx.toFixed(1)}px) saturate(165%)`;

      const W = viewW;
      const H = viewH;
      const wide = W >= 860;

      // Emblem focal center smoothly glides from right-center (next to code pane) to exact center in Act 4
      const titleReveal = easeInOutCubic(clamp01((t - 3.10) / 0.56));
      const startCx = wide ? (W < 1140 ? W * 0.745 : W * 0.72) : W * 0.50;
      const startCy = wide ? H * 0.48 : H * 0.23;
      const endCx = W * 0.50;
      const endCy = H * 0.40;
      const cx = startCx + (endCx - startCx) * titleReveal;
      const cy = startCy + (endCy - startCy) * titleReveal;
      const baseR = Math.min(W, H) * (wide ? (W < 1140 ? 0.185 : 0.205) : 0.135) * (1 + 0.11 * titleReveal);

      // Animate mini HUD equalizer bars
      const eqEnergy = t < 3.2 ? 1.0 : 0.45;
      for (let i = 0; i < eqBars.length; i++) {
        const h = 3 + Math.round((0.5 + 0.5 * Math.sin(t * (7.5 + i * 1.3) + i * 0.9)) * 8 * eqEnergy);
        eqBars[i].style.height = `${h}px`;
      }

      // 1. Live-coding frosted IDE pane
      const paneIn = easeOutCubic(clamp01((t - 0.04) / 0.40));
      const paneAlpha = paneIn * (1 - titleReveal);
      if (wide) {
        const slideX = -18 * (1 - paneIn) - 42 * titleReveal;
        codePane.style.opacity = paneAlpha.toFixed(3);
        codePane.style.transform = `translateY(-51%) translateX(${slideX.toFixed(1)}px) scale(${(1 - titleReveal * 0.06).toFixed(3)})`;
      } else {
        codePane.style.opacity = paneAlpha.toFixed(3);
        codePane.style.transform = `translate(-50%, -50%) scale(${(0.96 + 0.04 * paneIn - 0.06 * titleReveal).toFixed(3)})`;
      }

      let activeLineIdx = -1;
      for (let i = 0; i < CODE_SCRIPT.length; i++) {
        const spec = CODE_SCRIPT[i];
        const slot = lineEls[i];
        if (t < spec.start) continue;
        slot.row.style.opacity = "1";
        const frac = clamp01((t - spec.start) / Math.max(0.05, spec.end - spec.start));
        const chars = Math.floor(frac * spec.text.length);
        const isTyping = frac < 1;
        if (isTyping) activeLineIdx = i;
        else if (i === CODE_SCRIPT.length - 1 && t < 3.40) activeLineIdx = i;

        if (chars !== slot.lastChars || (frac >= 1 && spec.badge && !slot.badgeAdded)) {
          slot.lastChars = chars;
          const slice = spec.text.slice(0, chars);
          slot.txt.innerHTML = highlightLine(slice) + (isTyping ? '<span class="ghs-caret"></span>' : "");
          if (isTyping && t - lastTickSoundAt > 0.085) {
            lastTickSoundAt = t;
            synth.tick(0.010);
          }
          if (frac >= 1 && spec.badge && !slot.badgeAdded) {
            slot.badgeAdded = true;
            const b = document.createElement("span");
            b.className = "ghs-badge";
            b.textContent = spec.badge;
            slot.row.appendChild(b);
            if (spec.pulse && !slot.pulsed) {
              slot.pulsed = true;
              spawnCodeDataPulse(i, spec.pulse, t, cx, cy);
            }
          }
        }
      }
      for (let i = 0; i < lineEls.length; i++) {
        lineEls[i].row.classList.toggle("active", i === activeLineIdx);
      }

      // Synchronized musical beats
      if (!playedInvertSfx && t >= 0.78) {
        playedInvertSfx = true;
        synth.chord([523.25, 659.25, 783.99], 0.55, 0.014);
      }
      if (!playedLockSfx && t >= 1.82) {
        playedLockSfx = true;
        synth.chord([659.25, 783.99, 1046.5], 0.65, 0.016);
      }
      if (!playedIgniteSfx && t >= 2.94) {
        playedIgniteSfx = true;
        synth.chord([523.25, 783.99, 1046.5, 1318.5, 1567.98], 0.95, 0.019);
      }

      // Live compiler terminal output & progress bar
      const compilePct = Math.round(easeOutCubic(clamp01((t - 0.10) / 2.84)) * 100);
      barFill.style.width = `${compilePct}%`;
      termPct.textContent = `${compilePct}%`;
      if (t < 0.72) {
        termPrev.textContent = "› [00.08s] runtime.mount() → zero-dep canvas2d ok";
        termMsg.textContent = "› inverting gravitational field [g = -9.81 m/s²]...";
        footLeft.textContent = `GRAVITY: +9.81 → -9.81 m/s² · ${W}×${H}@${curDpr.toFixed(1)}x`;
      } else if (t < 1.76) {
        termPrev.textContent = "› [00.96s] Field.invert(-9.81) → zero-g vector locked";
        termMsg.textContent = "› fracturing 28 beveled quartz facets [arch.svg]...";
        footLeft.textContent = "GRAVITY: -9.81 m/s² · SHARDS: 28 BEVEL QUARTZ";
      } else if (t < 2.94) {
        termPrev.textContent = "› [1.66s] Crystal.fracture(28) → bevel shader compiled";
        termMsg.textContent = "› linking heterochromia twin-star shader [120Hz]...";
        footLeft.textContent = "GRAVITY: -9.81 m/s² · TWIN-STAR: LOCKING";
      } else {
        termPrev.textContent = "› [2.52s] TwinStar.awaken(#f472b6, #fbbf24) → synced";
        termMsg.textContent = "✦ BUILD READY · 0 ERRORS · GRAVITY INVERTED";
        termMsg.style.color = pal.mint;
        footLeft.textContent = `GRAVITY: -9.81 m/s² · KERNEL: ONLINE ✦ · ${W}×${H}`;
      }
      hudRight.textContent = `${osLabel} · ${pal.label} · T+${t.toFixed(2)}s`;

      // Act 4 Hero Wordmark with per-letter cryptographic glyph decode!
      const wordIn = easeOutExpo(clamp01((t - 3.16) / 0.70));
      titleWrap.style.opacity = wordIn.toFixed(3);
      titleWrap.style.transform = `translate(-50%, ${(-50 + (1 - wordIn) * 16).toFixed(1)}%) scale(${(0.95 + 0.05 * wordIn).toFixed(4)})`;
      ruleEl.style.width = `${Math.round(easeOutExpo(clamp01((t - 3.30) / 0.65)) * 340)}px`;
      if (t >= 3.14) {
        const dp = clamp01((t - 3.16) / 0.68);
        let built = "";
        for (let i = 0; i < WORD_TARGET.length; i++) {
          const lockAt = (i + 1) / (WORD_TARGET.length + 1.5);
          if (dp >= lockAt) built += WORD_TARGET[i];
          else {
            const gi = (Math.floor(t * 28) + i * 3) % DECODE_GLYPHS.length;
            built += DECODE_GLYPHS[gi];
          }
        }
        if (built !== lastWordRendered) {
          lastWordRendered = built;
          wordmarkEl.textContent = built;
        }
      }

      // ================================================================
      // 2. CANVAS 60-120FPS CHOREOGRAPHY STAGE
      // ================================================================
      ctx.clearRect(0, 0, W, H);

      // 2a. Soft atmospheric Aurora sky ribbon wave
      ctx.save();
      const waveA = 0.08 + 0.04 * Math.sin(t * 1.4);
      const wg = ctx.createLinearGradient(0, 0, W, H * 0.45);
      wg.addColorStop(0, `rgba(${pal.coolRgb}, 0)`);
      wg.addColorStop(0.32, `rgba(${pal.coolRgb}, ${waveA.toFixed(3)})`);
      wg.addColorStop(0.56, `rgba(${pal.goldRgb}, ${(waveA * 0.75).toFixed(3)})`);
      wg.addColorStop(0.78, `rgba(${pal.warmRgb}, ${waveA.toFixed(3)})`);
      wg.addColorStop(1, `rgba(${pal.warmRgb}, 0)`);
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x <= W; x += 64) {
        const y = H * 0.22 + Math.sin(x * 0.0045 + t * 0.9) * 34 + Math.cos(x * 0.008 - t * 0.6) * 18;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2b. Precision blueprint coordinate grid + crosshair intersections + gravity inversion laser
      const gridAlpha = 0.072 * easeOutCubic(clamp01(t / 0.48)) * (1 - 0.35 * titleReveal);
      if (gridAlpha > 0.005) {
        ctx.save();
        const step = 48;
        ctx.strokeStyle = `rgba(${pal.coolRgb}, ${gridAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = (W % step) / 2; gx < W; gx += step) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, H);
        }
        for (let gy = (H % step) / 2; gy < H; gy += step) {
          ctx.moveTo(0, gy);
          ctx.lineTo(W, gy);
        }
        ctx.stroke();

        // Horizon gravity-inversion laser sweep (0.60s -> 1.40s)
        if (t >= 0.60 && t <= 1.45) {
          const lp = clamp01((t - 0.60) / 0.76);
          const ly = H * (1 - easeOutCubic(lp));
          const la = Math.sin(lp * Math.PI) * 0.90;
          const lg = ctx.createLinearGradient(0, ly, W, ly);
          lg.addColorStop(0, "rgba(255,255,255,0)");
          lg.addColorStop(0.22, `rgba(${pal.coolRgb}, ${(la * 0.85).toFixed(2)})`);
          lg.addColorStop(0.50, `rgba(${pal.goldRgb}, ${la.toFixed(2)})`);
          lg.addColorStop(0.78, `rgba(${pal.warmRgb}, ${(la * 0.85).toFixed(2)})`);
          lg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = lg;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, ly);
          ctx.lineTo(W, ly);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2c. Zero-gravity upward star-dust, code glyphs, & depth crystal splinters
      const liftStrength = easeOutCubic(clamp01((t - 0.60) / 0.55));
      if (liftStrength > 0.01) {
        ctx.save();
        ctx.font = '500 11px "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace';
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const mx = ((m.x + m.vx * t * 1.4) % 1 + 1) % 1;
          const my = ((m.y + m.vy * Math.max(0, t - 0.55) * 1.38) % 1 + 1) % 1;
          const px = mx * W;
          const py = my * H;
          const twinkle = 0.45 + 0.55 * Math.sin(t * 3.4 + m.phase);
          if (m.kind === "glyph") {
            ctx.globalAlpha = 0.26 * liftStrength * twinkle;
            ctx.fillStyle = m.col;
            ctx.fillText(m.glyph, px, py);
          } else if (m.kind === "star") {
            ctx.globalAlpha = 0.66 * liftStrength * twinkle;
            ctx.fillStyle = m.col;
            drawFourPointStar(ctx, px, py, m.r * 2.1, t * 0.9 + m.phase);
          } else if (m.kind === "shard") {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(m.rot + t * m.vrot);
            ctx.globalAlpha = 0.16 * liftStrength * twinkle;
            ctx.fillStyle = m.col;
            ctx.beginPath();
            ctx.moveTo(0, -m.r * 4.2);
            ctx.lineTo(m.r * 2.1, 0);
            ctx.lineTo(0, m.r * 3.2);
            ctx.lineTo(-m.r * 1.5, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else {
            ctx.globalAlpha = 0.48 * liftStrength * twinkle;
            ctx.fillStyle = m.col;
            ctx.beginPath();
            ctx.arc(px, py, m.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 2d. Fiber-optic AST Data Pulses shooting from Code Pane into the Crystal Emblem!
      for (let i = dataPulses.length - 1; i >= 0; i--) {
        const dp = dataPulses[i];
        const u = (t - dp.start) / dp.dur;
        if (u >= 1.15) { dataPulses.splice(i, 1); continue; }
        const p = easeInOutCubic(clamp01(u));
        const trailStart = Math.max(0, p - 0.34);
        ctx.save();
        // Faint curved guide arc
        ctx.strokeStyle = `rgba(${dp.colRgb}, ${(0.18 * (1 - clamp01(u))).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.moveTo(dp.sx, dp.sy);
        ctx.quadraticCurveTo(dp.mx, dp.my, dp.tx, dp.ty);
        ctx.stroke();
        ctx.setLineDash([]);

        // Glowing moving packet ribbon along the quadratic curve
        const steps = 14;
        ctx.lineCap = "round";
        for (let s = 1; s <= steps; s++) {
          const a = trailStart + ((p - trailStart) * (s - 1)) / steps;
          const b = trailStart + ((p - trailStart) * s) / steps;
          const pt = (k) => ({
            x: (1 - k) * (1 - k) * dp.sx + 2 * (1 - k) * k * dp.mx + k * k * dp.tx,
            y: (1 - k) * (1 - k) * dp.sy + 2 * (1 - k) * k * dp.my + k * k * dp.ty,
          });
          const p1 = pt(a), p2 = pt(b);
          const frac = s / steps;
          ctx.strokeStyle = `rgba(${dp.colRgb}, ${(frac * 0.92 * (1 - Math.max(0, u - 0.85) * 3)).toFixed(3)})`;
          ctx.lineWidth = 1.2 + frac * 3.0;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        if (u <= 1.0) {
          const headX = (1 - p) * (1 - p) * dp.sx + 2 * (1 - p) * p * dp.mx + p * p * dp.tx;
          const headY = (1 - p) * (1 - p) * dp.sy + 2 * (1 - p) * p * dp.my + p * p * dp.ty;
          ctx.shadowColor = dp.col;
          ctx.shadowBlur = 14;
          ctx.fillStyle = "#ffffff";
          drawFourPointStar(ctx, headX, headY, 6.2, t * 5);
        }
        ctx.restore();
      }

      // 2e. Centerpiece Crystal Emblem Stage (Astrolabe + Curved 28-Facet Arch + True 3D Twin-Stars + Hologram Hakimi Crest)
      const ringIn = easeOutCubic(clamp01((t - 0.38) / 0.72));
      const igniteP = easeOutExpo(clamp01((t - 2.94) / 0.56));
      if (ringIn > 0.01) {
        ctx.save();
        ctx.translate(cx, cy);

        // Ambient nebula core halo
        const nebulaR = baseR * (1.68 + 0.36 * igniteP);
        const ng = ctx.createRadialGradient(0, 0, baseR * 0.08, 0, 0, nebulaR);
        ng.addColorStop(0, `rgba(${pal.coolRgb}, ${(0.20 + 0.16 * igniteP).toFixed(3)})`);
        ng.addColorStop(0.42, `rgba(${pal.warmRgb}, ${(0.11 + 0.10 * igniteP).toFixed(3)})`);
        ng.addColorStop(0.74, `rgba(${pal.goldRgb}, ${(0.05 + 0.06 * igniteP).toFixed(3)})`);
        ng.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(0, 0, nebulaR, 0, Math.PI * 2);
        ctx.fill();

        // Outer calibrated astrolabe ring + dual micro-compass ticks
        ctx.save();
        ctx.rotate(t * 0.14);
        ctx.strokeStyle = `rgba(${pal.coolRgb}, ${(0.36 * ringIn).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 1.22, 0, Math.PI * 2 * ringIn);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = `rgba(${pal.goldRgb}, ${(0.42 * ringIn).toFixed(3)})`;
        ctx.lineWidth = 1;
        for (let d = 0; d < 36; d++) {
          const ang = (d * Math.PI * 2) / 36;
          const r1 = baseR * (d % 3 === 0 ? 1.14 : 1.185);
          const r2 = baseR * 1.25;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
          ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
          ctx.stroke();
        }
        ctx.restore();

        // Technical CAD Callout Leader Lines around the emblem (Arknights architectural polish!)
        const calloutAlpha = easeOutCubic(clamp01((t - 1.35) / 0.50)) * (1 - 0.35 * titleReveal);
        if (calloutAlpha > 0.02 && (W >= 1080 || titleReveal > 0.45)) {
          ctx.save();
          ctx.globalAlpha = calloutAlpha * 0.72;
          ctx.font = '500 9.5px "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace';
          ctx.strokeStyle = `rgba(${pal.coolRgb}, 0.52)`;
          ctx.fillStyle = `rgba(222, 236, 255, 0.82)`;
          ctx.lineWidth = 0.9;
          // Top-right leader (right-clamped cleanly inside viewport!)
          const trEnd = Math.min(baseR * 1.44, W - cx - 26);
          if (trEnd > baseR * 0.95) {
            ctx.beginPath();
            ctx.moveTo(baseR * 0.76, -baseR * 0.76);
            ctx.lineTo(baseR * 1.02, -baseR * 1.02);
            ctx.lineTo(trEnd, -baseR * 1.02);
            ctx.stroke();
            ctx.textAlign = "right";
            ctx.fillText("ARCH.V10 // 28 FACETS", trEnd, -baseR * 1.07);
            ctx.textAlign = "left";
          }
          // Bottom-left leader
          ctx.beginPath();
          ctx.moveTo(-baseR * 0.84, baseR * 0.68);
          ctx.lineTo(-baseR * 1.08, baseR * 0.90);
          ctx.lineTo(-baseR * 1.44, baseR * 0.90);
          ctx.stroke();
          ctx.fillText("ΔG -9.81 · ZERO-G", -baseR * 1.44, baseR * 0.84);
          ctx.restore();
        }

        // Precompute 3D Twin-Star positions (depth-sorted behind vs in front of emblem!)
        let tsActive = false;
        let tsRx = 0, tsRy = 0, tsCt = 1, tsSt = 0, tsAng1 = 0, tsAng2 = 0, pPink = null, pGold = null;
        if (t >= 1.88) {
          tsActive = true;
          const orbP = clamp01((t - 1.88) / 1.06);
          const spiralShrink = t < 2.94 ? 1.42 - 0.94 * easeInOutCubic(orbP) : 0.48 + 0.72 * easeOutExpo(clamp01((t - 2.94) / 0.88));
          tsAng1 = (t - 1.88) * 4.2 - 0.4;
          tsAng2 = tsAng1 + Math.PI;
          tsRx = baseR * 1.18 * spiralShrink;
          tsRy = baseR * 0.40 * spiralShrink;
          const tilt = -0.22;
          tsCt = Math.cos(tilt);
          tsSt = Math.sin(tilt);
          const pt3d = (a) => {
            const lx = Math.cos(a) * tsRx;
            const ly = Math.sin(a) * tsRy;
            return { x: lx * tsCt - ly * tsSt, y: lx * tsSt + ly * tsCt - baseR * 0.14, z: Math.sin(a) };
          };
          pPink = pt3d(tsAng1);
          pGold = pt3d(tsAng2);
          trailPink.push(pPink);
          trailGold.push(pGold);
          if (trailPink.length > 24) trailPink.shift();
          if (trailGold.length > 24) trailGold.shift();

          // Back half of 3D twin-star orbit ring & trails (STRICTLY BEHIND crystal emblem!)
          ctx.save();
          ctx.strokeStyle = `rgba(${pal.warmRgb}, ${(0.24 * ringIn).toFixed(3)})`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.ellipse(0, -baseR * 0.14, tsRx, tsRy, tilt, Math.PI, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          drawTwinStarHalf(false, cx, cy, baseR, t, tsRx, tsRy, tsCt, tsSt, tsAng1, tsAng2, pPink, pGold);
        }

        // CAD Wireframe Curved Arch construction guide (0.65s -> 1.75s)
        const wireP = easeOutCubic(clamp01((t - 0.64) / 0.62));
        const wireFade = 1 - 0.72 * easeOutCubic(clamp01((t - 1.68) / 0.52));
        if (wireP > 0.01) {
          ctx.save();
          ctx.globalAlpha = wireP * wireFade;
          ctx.strokeStyle = `rgba(${pal.coolRgb}, 0.66)`;
          ctx.lineWidth = 1.25;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(-0.84 * baseR, 0.80 * baseR);
          ctx.bezierCurveTo(-0.42 * baseR, -0.35 * baseR, -0.20 * baseR, -0.92 * baseR, 0, -0.88 * baseR);
          ctx.bezierCurveTo(0.20 * baseR, -0.92 * baseR, 0.42 * baseR, -0.35 * baseR, 0.84 * baseR, 0.80 * baseR);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-0.52 * baseR, 0.78 * baseR);
          ctx.bezierCurveTo(-0.24 * baseR, 0.05 * baseR, -0.10 * baseR, -0.54 * baseR, 0, -0.52 * baseR);
          ctx.bezierCurveTo(0.10 * baseR, -0.54 * baseR, 0.24 * baseR, 0.05 * baseR, 0.52 * baseR, 0.78 * baseR);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // 28 Chiseled Beveled Crystal Facets with Recessed Inner Terraces!
        for (let i = 0; i < facets.length; i++) {
          const f = facets[i];
          if (t < f.delay) continue;
          const p = easeOutExpo(clamp01((t - f.delay) / 0.54));
          const curCx = f.ox + (f.cx - f.ox) * p;
          const curCy = f.oy + (f.cy - f.oy) * p;
          const curRot = f.rot0 * (1 - p);
          const breathe = p >= 0.99 ? Math.sin(t * 2.5 + f.band * 0.65) * 0.011 : 0;
          const shimmer = 0.5 + 0.5 * Math.sin(t * 3.8 - f.cx * 2.5 - f.cy * 2.2);

          ctx.save();
          ctx.translate(curCx * baseR, (curCy + breathe) * baseR);
          ctx.rotate(curRot);
          ctx.globalAlpha = clamp01(p * 1.4);

          ctx.beginPath();
          for (let k = 0; k < f.pts.length; k++) {
            const vx = (f.pts[k][0] - f.cx) * baseR;
            const vy = (f.pts[k][1] - f.cy) * baseR;
            if (k === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          }
          ctx.closePath();

          const grad = ctx.createLinearGradient(-baseR * 0.35, -baseR * 0.35, baseR * 0.35, baseR * 0.35);
          if (f.side === "C") {
            grad.addColorStop(0, `rgba(255, 250, 232, ${(0.58 + 0.28 * igniteP + 0.10 * shimmer).toFixed(2)})`);
            grad.addColorStop(0.55, `rgba(${pal.goldRgb}, ${(0.48 + 0.30 * igniteP).toFixed(2)})`);
            grad.addColorStop(1, `rgba(${pal.warmRgb}, ${(0.36 + 0.30 * igniteP).toFixed(2)})`);
          } else if (f.side === "L") {
            grad.addColorStop(0, `rgba(236, 246, 255, ${(0.30 + f.lit * 0.25 + 0.16 * igniteP + 0.08 * shimmer).toFixed(2)})`);
            grad.addColorStop(1, `rgba(${pal.coolRgb}, ${(0.22 + f.lit * 0.22 + 0.18 * igniteP).toFixed(2)})`);
          } else {
            grad.addColorStop(0, `rgba(${pal.warmRgb}, ${(0.18 + f.lit * 0.24 + 0.20 * igniteP + 0.06 * shimmer).toFixed(2)})`);
            grad.addColorStop(1, `rgba(18, 22, 56, ${(0.64 - 0.14 * igniteP).toFixed(2)})`);
          }
          ctx.fillStyle = grad;
          ctx.fill();

          // Recessed inner crystal terrace highlight (authentic cut-quartz stepped planes!)
          if (f.hasInset && p > 0.75) {
            ctx.beginPath();
            for (let k = 0; k < f.inset.length; k++) {
              const ix = (f.inset[k][0] - f.cx) * baseR;
              const iy = (f.inset[k][1] - f.cy) * baseR;
              if (k === 0) ctx.moveTo(ix, iy);
              else ctx.lineTo(ix, iy);
            }
            ctx.closePath();
            ctx.strokeStyle = f.side === "L" ? "rgba(240, 248, 255, 0.24)" : `rgba(${pal.warmRgb}, 0.20)`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }

          // Directional key-lit bevel rim
          ctx.strokeStyle =
            f.side === "C"
              ? `rgba(255, 248, 220, ${(0.82 + 0.18 * igniteP).toFixed(2)})`
              : f.side === "L"
                ? `rgba(232, 245, 255, ${(0.58 + 0.34 * igniteP).toFixed(2)})`
                : `rgba(${pal.warmRgb}, ${(0.40 + 0.40 * igniteP).toFixed(2)})`;
          ctx.lineWidth = f.side === "C" ? 1.4 : 1.0;
          ctx.stroke();
          ctx.restore();
        }

        // Assembly lock-in geometric shockwave at t = 1.84s
        if (t >= 1.82 && t <= 2.70) {
          const sp = clamp01((t - 1.82) / 0.80);
          ctx.save();
          ctx.globalAlpha = (1 - sp) * 0.78;
          ctx.strokeStyle = pal.cool;
          ctx.lineWidth = 2.0 * (1 - sp * 0.5);
          ctx.beginPath();
          ctx.arc(0, 0, baseR * (0.52 + sp * 1.25), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Holographic Crystal-Cut Hakimi Starlight Crest inside lower arch portal (t >= 2.94s)
        // Uses a soft chamfered octagon crystal frame + subtle radial feather + rotating orbital brackets (NO sticker look!)
        if (hakimiReady && igniteP > 0.02) {
          const medR = baseR * 0.36;
          const medY = baseR * 0.46;
          const traceHex = (r) => {
            ctx.beginPath();
            for (let s = 0; s < 8; s++) {
              const a = (s * Math.PI) / 4 + Math.PI / 8;
              const px = Math.cos(a) * r;
              const py = medY + Math.sin(a) * r;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          };

          // Soft holographic radial glow behind portrait
          ctx.save();
          const hg = ctx.createRadialGradient(0, medY, medR * 0.15, 0, medY, medR * 1.38);
          hg.addColorStop(0, `rgba(${pal.coolRgb}, ${(0.30 * igniteP).toFixed(3)})`);
          hg.addColorStop(0.55, `rgba(${pal.warmRgb}, ${(0.16 * igniteP).toFixed(3)})`);
          hg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(0, medY, medR * 1.38, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Octagonal crystal-cut translucent viewport
          ctx.save();
          ctx.globalAlpha = igniteP * 0.94;
          traceHex(medR);
          ctx.clip();
          const mbg = ctx.createLinearGradient(-medR, medY - medR, medR, medY + medR);
          mbg.addColorStop(0, "rgba(22, 34, 78, 0.72)");
          mbg.addColorStop(1, "rgba(42, 20, 62, 0.76)");
          ctx.fillStyle = mbg;
          ctx.fillRect(-medR, medY - medR, medR * 2, medR * 2);

          const imgH = medR * 3.05;
          const imgW = imgH * (hakimiImg.naturalWidth / Math.max(1, hakimiImg.naturalHeight));
          ctx.drawImage(hakimiImg, -imgW / 2, medY - imgH * 0.42, imgW, imgH);

          // Diagonal holographic prism sheen sweep across the crystal crest
          const sheenX = -medR * 2.2 + ((t * 1.4) % 2.4) * medR * 2.2;
          const sg = ctx.createLinearGradient(sheenX - 24, medY - medR, sheenX + 24, medY + medR);
          sg.addColorStop(0, "rgba(255,255,255,0)");
          sg.addColorStop(0.5, "rgba(232, 246, 255, 0.24)");
          sg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = sg;
          ctx.fillRect(-medR, medY - medR, medR * 2, medR * 2);
          ctx.restore();

          // Crisp beveled crystal frame + micro orbital corner brackets
          ctx.save();
          ctx.globalAlpha = igniteP * 0.90;
          const mg = ctx.createLinearGradient(-medR, medY - medR, medR, medY + medR);
          mg.addColorStop(0, "#ffffff");
          mg.addColorStop(0.32, pal.cool);
          mg.addColorStop(0.65, pal.gold);
          mg.addColorStop(1, pal.warm);
          ctx.strokeStyle = mg;
          ctx.lineWidth = 1.65;
          ctx.shadowColor = pal.cool;
          ctx.shadowBlur = 12;
          traceHex(medR);
          ctx.stroke();

          // Rotating precision holographic bracket arcs outside the octagon
          ctx.shadowBlur = 0;
          ctx.strokeStyle = `rgba(${pal.goldRgb}, 0.65)`;
          ctx.lineWidth = 1.2;
          for (let b = 0; b < 4; b++) {
            const ba = t * 0.55 + (b * Math.PI) / 2;
            ctx.beginPath();
            ctx.arc(0, medY, medR * 1.15, ba - 0.24, ba + 0.24);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Front half of 3D Twin-Star orbit (sweeps IN FRONT of crystal arch, elevated cleanly above Hakimi's eyes!)
        if (tsActive) {
          ctx.save();
          ctx.strokeStyle = `rgba(${pal.coolRgb}, ${(0.34 * ringIn).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(0, -baseR * 0.14, tsRx, tsRy, -0.22, 0, Math.PI);
          ctx.stroke();
          ctx.restore();
          drawTwinStarHalf(true, cx, cy, baseR, t, tsRx, tsRy, tsCt, tsSt, tsAng1, tsAng2, pPink, pGold);
        }

        // Ignition Prism Burst + Radial Star Sparks + Horizontal Anamorphic Flare (t >= 2.94s)
        if (t >= 2.94) {
          if (!sparksSpawned) {
            sparksSpawned = true;
            for (let i = 0; i < 28; i++) {
              const a = (i * Math.PI * 2) / 28 + (Math.random() - 0.5) * 0.22;
              const spd = 110 + Math.random() * 210;
              sparks.push({
                x: 0,
                y: -baseR * 0.16,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                r: 2.2 + Math.random() * 3.4,
                born: t,
                life: 0.72 + Math.random() * 0.58,
                col: i % 3 === 0 ? pal.cool : i % 3 === 1 ? pal.gold : pal.warm,
              });
            }
          }
          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            const age = t - sp.born;
            if (age >= sp.life) { sparks.splice(i, 1); continue; }
            const prog = age / sp.life;
            const drag = 1 - Math.exp(-age * 3.2);
            const sx = sp.vx * drag * 0.42;
            const sy = sp.vy * drag * 0.42 - baseR * 0.16;
            ctx.save();
            ctx.globalAlpha = (1 - prog) * 0.92;
            ctx.fillStyle = sp.col;
            ctx.shadowColor = sp.col;
            ctx.shadowBlur = 8;
            drawFourPointStar(ctx, sx, sy, sp.r * (1 - prog * 0.45), age * 4.5);
            ctx.restore();
          }

          if (t <= 4.18) {
            const fp = clamp01((t - 2.94) / 1.12);
            const flareEnv = Math.sin(clamp01((t - 2.94) / 0.22) * (Math.PI / 2)) * (1 - easeOutCubic(clamp01((t - 3.08) / 1.00)));
            if (flareEnv > 0.01) {
              ctx.save();
              const flareW = W * (0.48 + 0.48 * easeOutExpo(fp));
              const fg = ctx.createLinearGradient(-flareW, -baseR * 0.16, flareW, -baseR * 0.16);
              fg.addColorStop(0, "rgba(255,255,255,0)");
              fg.addColorStop(0.26, `rgba(${pal.coolRgb}, ${(flareEnv * 0.58).toFixed(3)})`);
              fg.addColorStop(0.50, `rgba(255, 250, 234, ${(flareEnv * 0.96).toFixed(3)})`);
              fg.addColorStop(0.74, `rgba(${pal.warmRgb}, ${(flareEnv * 0.58).toFixed(3)})`);
              fg.addColorStop(1, "rgba(255,255,255,0)");
              ctx.fillStyle = fg;
              ctx.fillRect(-flareW, -baseR * 0.16 - 2.6, flareW * 2, 5.2);
              ctx.globalAlpha = flareEnv * 0.72;
              ctx.fillStyle = "#ffffff";
              drawFourPointStar(ctx, 0, -baseR * 0.16, 28 * flareEnv + 8, t * 1.4);
              ctx.restore();
            }
            ctx.save();
            ctx.globalAlpha = (1 - fp) * 0.82;
            ctx.strokeStyle = pal.gold;
            ctx.lineWidth = 2.4 * (1 - fp * 0.6);
            ctx.beginPath();
            ctx.arc(0, -baseR * 0.16, baseR * (0.38 + fp * 2.15), 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = (1 - fp) * 0.54;
            ctx.strokeStyle = pal.warm;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(0, -baseR * 0.16, baseR * (0.20 + fp * 1.60), 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
    return destroy;
  }

  window.__ghPlaySplash = playSplash;
  window.__ghStopSplash = stopSplash;
})();
