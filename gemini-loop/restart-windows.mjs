// Detached handoff. Do not hand a path or command string to a shell.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { probeCompanion } from "./companion-http.mjs";
import { readShutdownMarker, restartPending, stopPetArgs } from "./companion-lifecycle.mjs";

const base = path.dirname(fileURLToPath(import.meta.url));
const oldPid = Number(process.argv[2]);
const port = Number(process.argv[3]);
if (process.platform !== "win32" || !Number.isSafeInteger(oldPid) || oldPid <= 0 ||
    !Number.isInteger(port) || port < 1 || port > 65535) process.exit(1);

function alive() {
  try { process.kill(oldPid, 0); return true; } catch { return false; }
}
function pending() {
  return restartPending(readShutdownMarker(), oldPid);
}

const deadline = Date.now() + 5000;
while (alive() && Date.now() < deadline) await delay(180);
if (alive() || !pending() || await probeCompanion(port) || !pending()) process.exit(0);

const options = { cwd: base, windowsHide: true, stdio: "ignore" };
try {
  execFileSync("powershell.exe", stopPetArgs(port), { ...options, timeout: 5000 });
} catch (error) {
  console.error("[restart] Cannot stop pet:", error.message);
}
if (!pending()) process.exit(0);

const env = { ...process.env, HAKIMI_PORT: String(port), HAKIMI_RESTART_PID: String(oldPid) };
try {
  execFileSync("powershell.exe", [
    "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass",
    "-File", path.join(base, "start-windows.ps1"), "-CompanionOnly",
  ], { ...options, env, timeout: 20000 });
} catch (error) {
  console.error("[restart] PowerShell startup failed:", error.message);
}

// Confirm the new listener even if the wrapper returned success. A newer stop
// or an already-bound companion invalidates this helper's right to start Node.
if (!await probeCompanion(port) && pending()) {
  const next = spawn(process.execPath, [path.join(base, "loop-companion.mjs")], {
    ...options, env, detached: true, stdio: ["ignore", "inherit", "inherit"],
  });
  next.once("error", (error) => {
    console.error("[restart] Node fallback failed:", error.message);
    process.exitCode = 1;
  });
  next.once("spawn", () => next.unref());
}
