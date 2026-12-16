import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const IS_MAC = process.platform === "darwin";
const IS_WIN = process.platform === "win32";
const BASE_DIR = path.dirname(fileURLToPath(import.meta.url));
const LOG_FILE = path.join(BASE_DIR, "relaunch.log");

const PROXY_URL_ENV_KEYS = [
  "HTTPS_PROXY",
  "https_proxy",
  "HTTP_PROXY",
  "http_proxy",
  "ALL_PROXY",
  "all_proxy",
  "AGY_PROXY_URL",
];
const FORWARDABLE_NET_ENV_KEYS = [
  ...PROXY_URL_ENV_KEYS,
  "NO_PROXY",
  "no_proxy",
  "AGY_PROXY_STRICT_SSL",
  "AGY_CA_CERT",
  "SSL_CERT_FILE",
  "NODE_EXTRA_CA_CERTS",
];

function ensureLoopbackNoProxy(envObj) {
  if (!envObj || typeof envObj !== "object") return;
  const hasProxy = PROXY_URL_ENV_KEYS.some((k) => Boolean(String(envObj[k] || "").trim()));
  if (!hasProxy) return;
  const raw = String(envObj.NO_PROXY || envObj.no_proxy || "").trim();
  const parts = raw ? raw.split(",").map((s) => s.trim()).filter(Boolean) : [];
  for (const reqHost of ["localhost", "127.0.0.1", "::1"]) {
    if (!parts.some((p) => p.toLowerCase() === reqHost)) {
      parts.push(reqHost);
    }
  }
  const merged = parts.join(",");
  envObj.NO_PROXY = merged;
  envObj.no_proxy = merged;
}

// Guarantee loopback CDP probes in this process never route through an external HTTP_PROXY
ensureLoopbackNoProxy(process.env);

function getAgyDataDirs() {
  const dirs = [];
  if (IS_MAC) {
    dirs.push(path.join(os.homedir(), "Library", "Application Support", "Antigravity"));
  } else if (IS_WIN) {
    const appData = process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    dirs.push(path.join(appData, "Antigravity"));
    dirs.push(path.join(localAppData, "Antigravity"));
  } else {
    const cfg = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
    dirs.push(path.join(cfg, "Antigravity"));
  }
  return [...new Set(dirs)];
}

const AGY_DATA_DIRS = getAgyDataDirs();

function log(msg) {
  const ts = new Date().toISOString().replace("T", " ").slice(0, 19);
  try {
    fs.appendFileSync(LOG_FILE, `[${ts}] ${msg}\n`);
  } catch {}
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function detectWindowsRunningExe() {
  try {
    const { stdout } = await execFileAsync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | Where-Object { $_.Path } | Select-Object -First 1).Path",
      ],
      { windowsHide: true, timeout: 4000 }
    );
    const p = stdout.trim();
    if (p && fs.existsSync(p)) return p;
  } catch {}
  return "";
}

async function resolveAgyBinary() {
  if (process.env.ANTIGRAVITY_BIN && fs.existsSync(process.env.ANTIGRAVITY_BIN)) {
    return process.env.ANTIGRAVITY_BIN;
  }

  if (IS_MAC) {
    const candidates = [
      "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
      path.join(os.homedir(), "Applications", "Antigravity.app", "Contents", "MacOS", "Antigravity"),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }
    return candidates[0];
  }

  if (IS_WIN) {
    const running = await detectWindowsRunningExe();
    if (running) return running;

    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    const programFiles = process.env.PROGRAMFILES || "C:\\Program Files";
    const programFilesX86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    const candidates = [
      path.join(localAppData, "Programs", "Antigravity", "Antigravity.exe"),
      path.join(localAppData, "Antigravity", "Antigravity.exe"),
      path.join(programFiles, "Antigravity", "Antigravity.exe"),
      path.join(programFilesX86, "Antigravity", "Antigravity.exe"),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }

    // Fallback: search PATH or Windows Start Menu / Registry
    try {
      const { stdout } = await execFileAsync("where.exe", ["Antigravity.exe"], { windowsHide: true, timeout: 3000 });
      const first = stdout.trim().split(/\r?\n/)[0]?.trim();
      if (first && fs.existsSync(first)) return first;
    } catch {}
    try {
      const { stdout } = await execFileAsync(
        "powershell.exe",
        [
          "-NoProfile",
          "-NonInteractive",
          "-Command",
          "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; " +
            "$paths = @('HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*', 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*'); " +
            "$app = Get-ItemProperty $paths -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName -like '*Antigravity*' } | Select-Object -First 1; " +
            "if ($app.DisplayIcon) { $p = ($app.DisplayIcon -split ',')[0].Trim('\"'); if (Test-Path $p) { Write-Output $p; exit } } " +
            "if ($app.InstallLocation) { $p = Join-Path $app.InstallLocation 'Antigravity.exe'; if (Test-Path $p) { Write-Output $p } }",
        ],
        { windowsHide: true, timeout: 5000 }
      );
      const regPath = stdout.trim().split(/\r?\n/)[0]?.trim();
      if (regPath && fs.existsSync(regPath)) return regPath;
    } catch {}
    return "";
  }

  // Linux fallback
  for (const c of ["/usr/bin/antigravity", "/usr/local/bin/antigravity", "/opt/Antigravity/antigravity"]) {
    if (fs.existsSync(c)) return c;
  }
  return "antigravity";
}

// Antigravity 2.41.1+ spawns Node sidecars via agy-node.cmd (`Antigravity.exe --import=...sidecar_sdk/register_loader.js`)
// with ELECTRON_RUN_AS_NODE=1. Exclude these headless sidecars so they are never mistaken for the GUI window.
const AGY_NODE_SIDECAR_RE =
  /(?:^|\s)(?:--import(?:=|\s)|--require(?:=|\s)|-r\s|--eval(?:=|\s)|-e\s|--print(?:=|\s)|-p\s|--inspect(?:-[a-z]+)?(?:=|\s))|sidecar_sdk|register_loader\.(?:m?js|cjs)|agy-node\.(?:cmd|bat|exe|sh)/i;

async function findRunningAgyPids(agyBin) {
  if (IS_WIN) {
    try {
      const { stdout } = await execFileAsync(
        "powershell.exe",
        [
          "-NoProfile",
          "-NonInteractive",
          "-Command",
          "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; " +
            "$procs = @(Get-CimInstance Win32_Process -Filter \"Name='Antigravity.exe'\" -ErrorAction SilentlyContinue | Select-Object ProcessId,CommandLine); " +
            "if ($procs.Count -gt 0) { $procs | ConvertTo-Json -Compress }",
        ],
        { windowsHide: true, timeout: 4500 }
      );
      const raw = stdout.trim();
      if (raw) {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const hits = list
          .filter((p) => p && p.ProcessId && !AGY_NODE_SIDECAR_RE.test(String(p.CommandLine || "")))
          .map((p) => {
            const cmd = String(p.CommandLine || "");
            return {
              pid: String(p.ProcessId),
              cmd,
              isHelper: /--type=|--squirrel|relaunch-antigravity/i.test(cmd),
              hasCdpFlag: /--remote-debugging-port=/.test(cmd),
            };
          });
        return hits;
      }
      return [];
    } catch {}
    try {
      const { stdout } = await execFileAsync(
        "tasklist.exe",
        ["/FI", "IMAGENAME eq Antigravity.exe", "/NH"],
        { windowsHide: true, timeout: 3000 }
      );
      return /Antigravity\.exe/i.test(stdout) ? [{ pid: "win", cmd: "", hasCdpFlag: false }] : [];
    } catch {
      return [];
    }
  }
  try {
    const psBin = IS_MAC ? "/bin/ps" : "ps";
    const { stdout } = await execFileAsync(psBin, ["-ax", "-o", "pid=,command="], { timeout: 3000 });
    const hits = [];
    for (const line of stdout.split("\n")) {
      const m = line.trim().match(/^(\d+)\s+(.*)$/);
      if (!m) continue;
      const pid = m[1];
      const cmd = m[2];
      if (AGY_NODE_SIDECAR_RE.test(cmd)) continue;
      if (IS_MAC) {
        if (/\/Antigravity\.app\/Contents\/MacOS\/Antigravity(?:\s|$)/.test(cmd)) {
          hits.push({
            pid,
            cmd,
            isHelper: /--type=|relaunch-antigravity/.test(cmd),
            hasCdpFlag: /--remote-debugging-port=/.test(cmd),
          });
        }
      } else if (cmd.includes(agyBin) && !/--type=|relaunch-antigravity/.test(cmd)) {
        hits.push({ pid, cmd, isHelper: false, hasCdpFlag: /--remote-debugging-port=/.test(cmd) });
      }
    }
    return hits;
  } catch {
    return [];
  }
}

async function isAgyRunning(agyBin) {
  const hits = await findRunningAgyPids(agyBin);
  return hits.length > 0;
}

async function quitAntigravity(agyBin) {
  if (IS_MAC) {
    try {
      await execFileAsync("/usr/bin/osascript", ["-e", 'tell application "Antigravity" to quit']);
    } catch (e) {
      log(`osascript quit note: ${e?.message || e}`);
    }
    for (let i = 0; i < 24; i++) {
      if (!(await isAgyRunning(agyBin))) break;
      await sleep(250);
    }
    if (await isAgyRunning(agyBin)) {
      log("Sending SIGTERM to remaining Antigravity process...");
      const rem = await findRunningAgyPids(agyBin);
      for (const p of rem) {
        try { process.kill(Number(p.pid), "SIGTERM"); } catch {}
      }
      for (let i = 0; i < 30; i++) {
        if (!(await isAgyRunning(agyBin))) break;
        await sleep(250);
      }
    }
    return;
  }

  if (IS_WIN) {
    const initialHits = await findRunningAgyPids(agyBin);
    if (initialHits.length > 0) {
      const numericPids = initialHits.filter((h) => /^\d+$/.test(String(h.pid || ""))).map((h) => String(h.pid));
      const mainPids = initialHits
        .filter((h) => !h.isHelper && /^\d+$/.test(String(h.pid || "")))
        .map((h) => String(h.pid));
      const gracefulPids = mainPids.length > 0 ? mainPids : numericPids;
      try {
        if (gracefulPids.length > 0) {
          const args = [];
          for (const pid of gracefulPids) args.push("/PID", pid);
          await execFileAsync("taskkill.exe", args, { windowsHide: true, timeout: 4000 });
        } else {
          await execFileAsync("taskkill.exe", ["/IM", "Antigravity.exe"], { windowsHide: true, timeout: 4000 });
        }
      } catch (e) {
        log(`taskkill graceful note: ${e?.message || e}`);
      }
      for (let i = 0; i < 30; i++) {
        if (!(await isAgyRunning(agyBin))) break;
        await sleep(250);
      }
    }
    const remainingHits = await findRunningAgyPids(agyBin);
    if (remainingHits.length > 0) {
      log("Force-closing remaining Antigravity.exe GUI process tree...");
      const remPids = remainingHits.filter((h) => /^\d+$/.test(String(h.pid || ""))).map((h) => String(h.pid));
      try {
        if (remPids.length > 0) {
          const args = ["/F", "/T"];
          for (const pid of remPids) args.push("/PID", pid);
          await execFileAsync("taskkill.exe", args, { windowsHide: true, timeout: 5000 });
        } else {
          await execFileAsync("taskkill.exe", ["/F", "/IM", "Antigravity.exe", "/T"], {
            windowsHide: true,
            timeout: 5000,
          });
        }
      } catch {}
      for (let i = 0; i < 16; i++) {
        if (!(await isAgyRunning(agyBin))) break;
        await sleep(250);
      }
    }
    return;
  }

  try {
    await execFileAsync("pkill", ["-TERM", "-f", agyBin]);
  } catch {}
  for (let i = 0; i < 20; i++) {
    if (!(await isAgyRunning(agyBin))) break;
    await sleep(250);
  }
}

function hasAnyLockFile() {
  for (const dir of AGY_DATA_DIRS) {
    for (const name of ["SingletonLock", "lockfile"]) {
      try {
        fs.lstatSync(path.join(dir, name));
        return true;
      } catch {}
    }
  }
  return false;
}

function readDetectedPort() {
  for (const dir of AGY_DATA_DIRS) {
    const portFile = path.join(dir, "DevToolsActivePort");
    try {
      if (fs.existsSync(portFile)) {
        const line = fs.readFileSync(portFile, "utf8").trim().split(/\r?\n/)[0];
        if (line && /^\d+$/.test(line)) return { port: line, file: portFile };
      }
    } catch {}
  }
  return null;
}

async function isCdpPortAlive(port) {
  if (!port || typeof globalThis.fetch !== "function") return false;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 1200);
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/version`, { signal: ctrl.signal });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

async function focusAntigravity(agyBin) {
  if (IS_MAC) {
    const appBundleMatch = agyBin.match(/^(.*\.app)(?:\/Contents\/MacOS\/[^/]+)?$/);
    const appBundle = appBundleMatch ? appBundleMatch[1] : "/Applications/Antigravity.app";
    try {
      await execFileAsync("/usr/bin/open", ["-a", appBundle], { timeout: 6000 });
    } catch {}
    return;
  }
  if (IS_WIN) {
    try {
      const psFocus =
        "Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; " +
        "public static class GhWinFocus { " +
        "[DllImport(\"user32.dll\")] public static extern bool ShowWindowAsync(IntPtr hWnd, int nCmdShow); " +
        "[DllImport(\"user32.dll\")] public static extern bool SetForegroundWindow(IntPtr hWnd); " +
        "[DllImport(\"user32.dll\")] public static extern bool IsIconic(IntPtr hWnd); }'; " +
        "$p = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1; " +
        "if ($p) { if ([GhWinFocus]::IsIconic($p.MainWindowHandle)) { [void][GhWinFocus]::ShowWindowAsync($p.MainWindowHandle, 9) }; [void][GhWinFocus]::SetForegroundWindow($p.MainWindowHandle) }";
      await execFileAsync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", psFocus], {
        windowsHide: true,
        timeout: 4500,
      });
    } catch {}
  }
}

function tokenizeCommandLine(rawCmd) {
  const s = String(rawCmd || "").trim();
  if (!s) return [];
  const tokens = [];
  let cur = "";
  let inQuotes = false;
  let quoteChar = '"';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inQuotes) {
      if (ch === "\\" && i + 1 < s.length && s[i + 1] === quoteChar) {
        cur += quoteChar;
        i++;
      } else if (ch === quoteChar) {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"' || (!IS_WIN && ch === "'")) {
      inQuotes = true;
      quoteChar = ch;
    } else if (/\s/.test(ch)) {
      if (cur.length > 0) {
        tokens.push(cur);
        cur = "";
      }
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0) tokens.push(cur);
  return tokens;
}

function extractPreservedUserArgs(rawCmd, agyBin = "", isArgsOnly = false) {
  let rest = String(rawCmd || "").trim();
  if (!rest) return [];
  if (!isArgsOnly && agyBin && rest.toLowerCase().startsWith(agyBin.toLowerCase())) {
    rest = rest.slice(agyBin.length).trim();
    isArgsOnly = true;
  }
  const tokens = tokenizeCommandLine(rest);
  const startIdx = isArgsOnly ? 0 : 1;
  const kept = [];
  for (let i = startIdx; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok) continue;
    const low = tok.toLowerCase();
    if (
      low === "--remote-debugging-port" ||
      low === "--remote-allow-origins"
    ) {
      i++; // skip value token
      continue;
    }
    if (
      low.startsWith("--remote-debugging-port=") ||
      low.startsWith("--remote-allow-origins=") ||
      low.startsWith("--type=") ||
      low.startsWith("--squirrel") ||
      low === "--updated" ||
      low.startsWith("--inspect") ||
      /^[a-z][a-z0-9+.-]*:\/\/.*(?:oauth|callback|auth|code=)/i.test(tok) ||
      low.startsWith("antigravity://")
    ) {
      continue;
    }
    kept.push(tok);
  }
  return kept;
}

function registerCustomUserDataDirFromArgs(args) {
  for (let i = 0; i < args.length; i++) {
    const a = String(args[i] || "");
    let dir = "";
    if (a.toLowerCase().startsWith("--user-data-dir=")) {
      dir = a.slice("--user-data-dir=".length).trim().replace(/^["']|["']$/g, "");
    } else if (a.toLowerCase() === "--user-data-dir" && i + 1 < args.length) {
      dir = String(args[i + 1] || "").trim().replace(/^["']|["']$/g, "");
    }
    if (dir && !AGY_DATA_DIRS.includes(dir)) {
      AGY_DATA_DIRS.unshift(dir);
    }
  }
}

async function readWindowsShortcutUserArgs() {
  if (!IS_WIN) return [];
  try {
    const ps =
      "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; " +
      "$cands = @(" +
      "  (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Antigravity.lnk')," +
      "  (Join-Path ([Environment]::GetFolderPath('Programs')) 'Antigravity\\Antigravity.lnk')," +
      "  (Join-Path ([Environment]::GetFolderPath('Programs')) 'Antigravity.lnk')," +
      "  (Join-Path ([Environment]::GetFolderPath('CommonDesktopDirectory')) 'Antigravity.lnk')" +
      "); " +
      "$wsh = New-Object -ComObject WScript.Shell; " +
      "foreach ($p in $cands) { " +
      "  if ($p -and (Test-Path $p)) { " +
      "    $sc = $wsh.CreateShortcut($p); " +
      "    if ($sc.Arguments -and $sc.Arguments.Trim().Length -gt 0) { Write-Output $sc.Arguments.Trim(); exit } " +
      "  } " +
      "}";
    const { stdout } = await execFileAsync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", ps], {
      windowsHide: true,
      timeout: 3500,
    });
    const rawArgs = stdout.trim();
    if (rawArgs) return extractPreservedUserArgs(rawArgs, "", true);
  } catch {}
  return [];
}

async function captureMacRunningProcessNetEnv(pid) {
  const rescued = {};
  if (!IS_MAC || !pid || !/^\d+$/.test(String(pid))) return rescued;
  try {
    const { stdout } = await execFileAsync("/bin/ps", ["eww", "-p", String(pid), "-o", "command="], {
      timeout: 2500,
      maxBuffer: 1024 * 1024,
    });
    const text = String(stdout || "");
    for (const key of FORWARDABLE_NET_ENV_KEYS) {
      const re = new RegExp(`(?:^|\\s)${key}=([^\\s]+)`, "g");
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m[1]) rescued[key] = m[1];
      }
    }
  } catch {}
  for (const key of FORWARDABLE_NET_ENV_KEYS) {
    if (rescued[key]) continue;
    try {
      const { stdout } = await execFileAsync("/bin/launchctl", ["getenv", key], { timeout: 1200 });
      const val = String(stdout || "").trim();
      if (val) rescued[key] = val;
    } catch {}
  }
  // Fallback: also read user's macOS login shell (~/.zprofile / ~/.zshrc) in case launchd daemon started clean
  if (!PROXY_URL_ENV_KEYS.some((k) => Boolean(rescued[k]))) {
    try {
      const sh = process.env.SHELL && fs.existsSync(process.env.SHELL) ? process.env.SHELL : "/bin/zsh";
      const delim = "__HAKIMI_ENV_DELIM__";
      const { stdout } = await execFileAsync(sh, ["-ilc", `printf "${delim}\\n"; /usr/bin/env; printf "${delim}\\n"`], {
        timeout: 2600,
        env: { ...process.env, HOME: os.homedir() },
      });
      const txt = String(stdout || "");
      const sIdx = txt.indexOf(delim);
      const eIdx = sIdx >= 0 ? txt.indexOf(delim, sIdx + delim.length) : -1;
      if (sIdx >= 0 && eIdx > sIdx) {
        const block = txt.slice(sIdx + delim.length, eIdx);
        for (const line of block.split(/\r?\n/)) {
          const eq = line.indexOf("=");
          if (eq <= 0) continue;
          const k = line.slice(0, eq).trim();
          const v = line.slice(eq + 1).trim();
          if (v && FORWARDABLE_NET_ENV_KEYS.includes(k) && !rescued[k]) {
            rescued[k] = v;
          }
        }
      }
    } catch {}
  }
  return rescued;
}

function parseProxySpecToUrls(rawSpec) {
  const s = String(rawSpec || "").trim().replace(/^["']|["']$/g, "");
  if (!s || /^direct$/i.test(s)) return null;
  let httpUrl = "";
  let httpsUrl = "";
  let allUrl = "";
  const normalizeEndpoint = (ep, defaultScheme = "http") => {
    const clean = String(ep || "").trim();
    if (!clean) return "";
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(clean)) {
      return clean.replace(/^socks:\/\//i, "socks5://");
    }
    return `${defaultScheme}://${clean}`;
  };
  if (s.includes("=") && (s.includes(";") || /^(?:http|https|socks)\s*=/i.test(s))) {
    for (const part of s.split(";")) {
      const eq = part.indexOf("=");
      if (eq <= 0) continue;
      const k = part.slice(0, eq).trim().toLowerCase();
      const v = part.slice(eq + 1).trim();
      if (!v) continue;
      if (k === "https") httpsUrl = normalizeEndpoint(v, "http");
      else if (k === "http") httpUrl = normalizeEndpoint(v, "http");
      else if (k === "socks" || k === "socks5") allUrl = normalizeEndpoint(v, "socks5");
    }
  } else if (/^socks5?:\/\//i.test(s)) {
    allUrl = normalizeEndpoint(s, "socks5");
  } else {
    const u = normalizeEndpoint(s, "http");
    httpUrl = u;
    httpsUrl = u;
  }
  const primary = httpsUrl || httpUrl || allUrl;
  if (!primary) return null;
  try {
    const parsed = new URL(primary);
    const port = Number(parsed.port) || (parsed.protocol === "https:" ? 443 : 80);
    if (!parsed.hostname || !port) return null;
    return {
      host: parsed.hostname.replace(/^\[|\]$/g, ""),
      port,
      httpUrl: httpUrl || httpsUrl || allUrl,
      httpsUrl: httpsUrl || httpUrl || allUrl,
      allUrl,
    };
  } catch {
    return null;
  }
}

function isTcpEndpointAlive(host, port, timeoutMs = 180) {
  return new Promise((resolve) => {
    let settled = false;
    const sock = new net.Socket();
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      try { sock.destroy(); } catch {}
      resolve(ok);
    };
    sock.setTimeout(timeoutMs);
    sock.once("connect", () => finish(true));
    sock.once("timeout", () => finish(false));
    sock.once("error", () => finish(false));
    try {
      sock.connect(port, host);
    } catch {
      finish(false);
    }
  });
}

function extractProxyFlagFromArgs(args) {
  for (let i = 0; i < args.length; i++) {
    const a = String(args[i] || "");
    if (a.toLowerCase() === "--no-proxy-server") return { disabled: true, spec: "" };
    if (a.toLowerCase().startsWith("--proxy-server=")) {
      return { disabled: false, spec: a.slice("--proxy-server=".length).trim() };
    }
    if (a.toLowerCase() === "--proxy-server" && i + 1 < args.length) {
      return { disabled: false, spec: String(args[i + 1] || "").trim() };
    }
  }
  return { disabled: false, spec: "" };
}

function readAgySettingsHttpProxy() {
  for (const dir of AGY_DATA_DIRS) {
    const p = path.join(dir, "User", "settings.json");
    try {
      if (!fs.existsSync(p)) continue;
      const raw = fs.readFileSync(p, "utf8");
      const m = raw.match(/"http\.proxy"\s*:\s*"([^"]+)"/);
      if (m && m[1] && m[1].trim()) return m[1].trim();
    } catch {}
  }
  return "";
}

async function queryWindowsEnvAndSystemProxy() {
  if (!IS_WIN) return { regEnv: {}, sysProxy: "" };
  try {
    const keysLit = FORWARDABLE_NET_ENV_KEYS.map((k) => `'${k}'`).join(",");
    const ps =
      "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; " +
      `$keys = @(${keysLit}); ` +
      "$envMap = @{}; " +
      "foreach ($k in $keys) { " +
      "  $v = [Environment]::GetEnvironmentVariable($k, 'User'); " +
      "  if (-not $v) { $v = [Environment]::GetEnvironmentVariable($k, 'Machine') }; " +
      "  if ($v) { $envMap[$k] = $v } " +
      "}; " +
      "$sp = ''; " +
      "try { " +
      "  $ie = Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings' -ErrorAction SilentlyContinue; " +
      "  if ($ie -and $ie.ProxyEnable -eq 1 -and $ie.ProxyServer) { $sp = [string]$ie.ProxyServer } " +
      "} catch {}; " +
      "@{ regEnv = $envMap; sysProxy = $sp } | ConvertTo-Json -Compress";
    const { stdout } = await execFileAsync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", ps], {
      windowsHide: true,
      timeout: 3500,
    });
    const raw = stdout.trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        regEnv: parsed && typeof parsed.regEnv === "object" && parsed.regEnv ? parsed.regEnv : {},
        sysProxy: String(parsed?.sysProxy || "").trim(),
      };
    }
  } catch {}
  return { regEnv: {}, sysProxy: "" };
}

async function queryMacSystemProxy() {
  if (!IS_MAC) return "";
  try {
    const { stdout } = await execFileAsync("/usr/sbin/scutil", ["--proxy"], { timeout: 2000 });
    const txt = String(stdout || "");
    const getVal = (k) => {
      const m = txt.match(new RegExp(`^\\s*${k}\\s*:\\s*(.+)$`, "m"));
      return m ? m[1].trim() : "";
    };
    const parts = [];
    if (getVal("HTTPSEnable") === "1" && getVal("HTTPSProxy") && getVal("HTTPSPort")) {
      parts.push(`https=${getVal("HTTPSProxy")}:${getVal("HTTPSPort")}`);
    }
    if (getVal("HTTPEnable") === "1" && getVal("HTTPProxy") && getVal("HTTPPort")) {
      parts.push(`http=${getVal("HTTPProxy")}:${getVal("HTTPPort")}`);
    }
    if (getVal("SOCKSEnable") === "1" && getVal("SOCKSProxy") && getVal("SOCKSPort")) {
      parts.push(`socks5=${getVal("SOCKSProxy")}:${getVal("SOCKSPort")}`);
    }
    return parts.join(";");
  } catch {
    return "";
  }
}

async function buildLaunchEnvironment(preservedArgs, rescuedMacEnv = {}) {
  const env = IS_WIN ? { ...process.env } : { ...process.env, HOME: os.homedir() };

  if (IS_MAC && rescuedMacEnv) {
    for (const [k, v] of Object.entries(rescuedMacEnv)) {
      if (v && !String(env[k] || "").trim()) env[k] = v;
    }
  }

  let winSysProxy = "";
  if (IS_WIN) {
    const { regEnv, sysProxy } = await queryWindowsEnvAndSystemProxy();
    winSysProxy = sysProxy;
    for (const [k, v] of Object.entries(regEnv)) {
      if (v && !String(env[k] || "").trim()) env[k] = String(v);
    }
  }

  const proxyFlag = extractProxyFlagFromArgs(preservedArgs);
  const alreadyHasProxyEnv = PROXY_URL_ENV_KEYS.some((k) => Boolean(String(env[k] || "").trim()));

  if (!proxyFlag.disabled && !alreadyHasProxyEnv) {
    const candidates = [
      { source: "cli-flag", spec: proxyFlag.spec },
      { source: "agy-settings", spec: readAgySettingsHttpProxy() },
      { source: "os-sysproxy", spec: IS_WIN ? winSysProxy : IS_MAC ? await queryMacSystemProxy() : "" },
    ];
    for (const cand of candidates) {
      if (!cand.spec) continue;
      const parsed = parseProxySpecToUrls(cand.spec);
      if (!parsed) continue;
      const reachable = await isTcpEndpointAlive(parsed.host, parsed.port, 180);
      if (!reachable) {
        log(`Skipping unreachable ${cand.source} proxy ${parsed.host}:${parsed.port}`);
        continue;
      }
      if (parsed.httpsUrl) {
        env.HTTPS_PROXY = parsed.httpsUrl;
        env.https_proxy = parsed.httpsUrl;
      }
      if (parsed.httpUrl) {
        env.HTTP_PROXY = parsed.httpUrl;
        env.http_proxy = parsed.httpUrl;
      }
      if (parsed.allUrl) {
        env.ALL_PROXY = parsed.allUrl;
        env.all_proxy = parsed.allUrl;
      }
      log(`Bridged verified ${cand.source} proxy (${parsed.httpsUrl || parsed.allUrl}) for language_server OAuth`);
      break;
    }
  }

  ensureLoopbackNoProxy(env);
  return env;
}

async function main() {
  const smartMode = process.argv.includes("--smart");
  log(`Relaunch requested (platform=${process.platform}, node=${process.version}, smart=${smartMode})`);

  const agyBin = await resolveAgyBinary();
  if (!agyBin || (!IS_WIN && agyBin.startsWith("/") && !fs.existsSync(agyBin))) {
    const msg =
      "ERROR: Antigravity executable not found. Set ANTIGRAVITY_BIN env var to Antigravity.exe / Antigravity binary path.";
    log(msg);
    console.error(msg);
    process.exit(1);
  }
  log(`Resolved Antigravity binary: ${agyBin}`);

  const runningHits = await findRunningAgyPids(agyBin);
  const wasRunning = runningHits.length > 0;
  if (smartMode && wasRunning) {
    const existing = readDetectedPort();
    const portAlive = existing ? await isCdpPortAlive(existing.port) : false;
    const anyHasCdpFlag = runningHits.some((h) => h && typeof h === "object" && h.hasCdpFlag);
    let companionCdpOk = false;
    if (!portAlive && typeof globalThis.fetch === "function") {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 1000);
        const hr = await fetch(`http://127.0.0.1:${Number(process.env.HAKIMI_PORT) || 19829}/health`, { signal: ctrl.signal });
        clearTimeout(t);
        if (hr.ok) {
          const hj = await hr.json();
          companionCdpOk = Boolean(hj?.cdpConnected);
        }
      } catch {}
    }
    if (portAlive || companionCdpOk || anyHasCdpFlag) {
      log(
        `Smart launch: Antigravity already running with active CDP (port=${existing?.port || "cmdline"}, companion=${companionCdpOk}); focusing window.`
      );
      await focusAntigravity(agyBin);
      return;
    }
  }

  // Capture user CLI flags & process network env BEFORE quitting the running Antigravity instance!
  const mainHit = runningHits.find((h) => h && !h.isHelper && h.cmd) || runningHits.find((h) => h && h.cmd) || null;
  let preservedArgs = mainHit ? extractPreservedUserArgs(mainHit.cmd, agyBin, false) : [];
  if (preservedArgs.length === 0 && IS_WIN) {
    preservedArgs = await readWindowsShortcutUserArgs();
  }
  if (preservedArgs.length > 0) {
    registerCustomUserDataDirFromArgs(preservedArgs);
    log(`Preserving user CLI flags: ${preservedArgs.join(" ")}`);
  }
  const rescuedMacEnv = IS_MAC ? await captureMacRunningProcessNetEnv(mainHit?.pid || "") : {};

  // 1 & 2. Gracefully quit Antigravity before relaunching with CDP flags (skip if not running!)
  if (wasRunning) {
    await quitAntigravity(agyBin);
    // 3. Wait for SingletonLock to clear
    for (let i = 0; i < 20; i++) {
      if (!hasAnyLockFile()) break;
      await sleep(250);
    }
  } else {
    log("Antigravity not running; performing direct cold launch with CDP flags.");
  }

  for (const dir of AGY_DATA_DIRS) {
    try {
      fs.unlinkSync(path.join(dir, "DevToolsActivePort"));
    } catch {}
  }

  const launchEnv = await buildLaunchEnvironment(preservedArgs, rescuedMacEnv);

  // 4. Launch Antigravity with preserved user flags + exact CDP flags (zero shell globbing!)
  // On macOS, MUST launch the .app bundle via LaunchServices (`/usr/bin/open -n -a ... --args`)
  // instead of directly spawning Contents/MacOS/Antigravity, otherwise macOS TCC attributes
  // Microphone/Camera/Screen permissions to `node` instead of Antigravity.app and silently
  // feeds all-zero PCM silence to every microphone inside Antigravity!
  const args = [...preservedArgs, "--remote-debugging-port=0", "--remote-allow-origins=*"];
  if (IS_MAC) {
    const appBundleMatch = agyBin.match(/^(.*\.app)(?:\/Contents\/MacOS\/[^/]+)?$/);
    const appBundle = appBundleMatch ? appBundleMatch[1] : "/Applications/Antigravity.app";
    await sleep(350);
    const openEnvArgs = [];
    for (const k of FORWARDABLE_NET_ENV_KEYS) {
      const val = String(launchEnv[k] || "").trim();
      if (val && !/[\r\n\0]/.test(val)) {
        openEnvArgs.push("--env", `${k}=${val}`);
      }
    }
    log(`Launching via LaunchServices: /usr/bin/open -n -a "${appBundle}" (netEnvVars=${openEnvArgs.length / 2}) --args ${args.join(" ")}`);
    if (openEnvArgs.length > 0) {
      try {
        await execFileAsync("/usr/bin/open", ["-n", "-a", appBundle, ...openEnvArgs, "--args", ...args], {
          timeout: 12000,
          env: launchEnv,
        });
      } catch (e) {
        log(`open --env fallback (${e?.message || e}); retrying standard open`);
        await execFileAsync("/usr/bin/open", ["-n", "-a", appBundle, "--args", ...args], {
          timeout: 12000,
          env: launchEnv,
        });
      }
    } else {
      await execFileAsync("/usr/bin/open", ["-n", "-a", appBundle, "--args", ...args], {
        timeout: 12000,
        env: launchEnv,
      });
    }
  } else {
    log(`Spawning ${agyBin} ${args.join(" ")}`);
    let errFd = null;
    try {
      if (!IS_WIN) errFd = fs.openSync(LOG_FILE, "a");
    } catch {}
    const child = spawn(agyBin, args, {
      detached: true,
      stdio: errFd !== null ? ["ignore", "ignore", errFd] : "ignore",
      windowsHide: false,
      env: launchEnv,
    });
    child.unref();
    if (errFd !== null) {
      try { fs.closeSync(errFd); } catch {}
    }
    log(`Spawned Antigravity PID=${child.pid}`);
  }

  // 5. Wait up to 12s for DevToolsActivePort at 60ms cadence & nudge loop-companion immediately
  const companionPort = Number(process.env.HAKIMI_PORT) || 19829;
  for (let i = 0; i < 200; i++) {
    const found = readDetectedPort();
    if (found) {
      log(`SUCCESS: DevToolsActivePort ready on port ${found.port} (${found.file})`);
      if (typeof globalThis.fetch === "function") {
        try {
          await fetch(`http://127.0.0.1:${companionPort}/api/nudge-tick`, { method: "POST" });
        } catch {}
      }
      return;
    }
    await sleep(60);
  }
  log("Warning: DevToolsActivePort not detected within 12s");
}

main().catch((err) => {
  log(`FATAL: ${err?.stack || err}`);
  process.exit(1);
});
