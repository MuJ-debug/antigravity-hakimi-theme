import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const baseDir = path.dirname(fileURLToPath(import.meta.url));
export const markerPath = path.join(baseDir, ".companion-shutdown");
const markerTtlMs = 35000; // same window as floating-pet-win.cs and start-windows.ps1

function inspectMarker(file) {
  try {
    const mtime = fs.statSync(file).mtimeMs;
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
    } catch {} // A script may be between truncate and write. Honor mtime in that case.
    const ts = Number(data?.ts ?? data);
    const now = Date.now();
    const time = Math.max(...[ts, mtime].filter(t => Math.abs(now - t) <= markerTtlMs));
    return { time, pid: data?.pid, reason: data?.reason };
  } catch {}
  return null;
}

export function readShutdownMarker(file = markerPath) {
  const marker = inspectMarker(file);
  return Number.isFinite(marker?.time) ? marker : null;
}

export function writeCompanionShutdownMarker(reason) {
  const temp = markerPath + ".tmp-" + process.pid;
  try {
    const data = JSON.stringify({ ts: Date.now(), pid: process.pid, reason }) + "\n";
    fs.writeFileSync(temp, data);
    fs.renameSync(temp, markerPath);
    return true;
  } catch (error) {
    try { fs.unlinkSync(temp); } catch {}
    console.error("[loop-companion] Cannot record shutdown:", error.message);
    return false;
  }
}

export function restartPending(marker, pid) {
  return marker?.reason === "update-restart" && marker.pid === pid && Number.isFinite(marker.time);
}

// Only the listener may retire an old marker. An in-flight revival must never
// erase a stop, and a restart helper may only consume its own handoff.
export function acceptStartup({ watchdog, restartPid, startedAt }, file = markerPath) {
  const marker = inspectMarker(file);
  if (restartPid) {
    if (!restartPending(marker, restartPid)) return false;
  } else if (marker && Number.isFinite(marker.time) && (watchdog || marker.time >= startedAt)) {
    return false;
  }
  if (!marker) return true;
  try {
    fs.unlinkSync(file);
  } catch (error) {
    if (error.code !== "ENOENT") console.warn("[loop-companion] Cannot retire shutdown marker:", error.message);
  }
  return true;
}

export function stopPetArgs(port) {
  return ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File",
    path.join(baseDir, "stop-windows.ps1"), "-PetOnly", "-Port", String(port)];
}

// Preserve inherited append handles (WMI, launchd, nohup). Renaming a live
// log would redirect future writes to the old inode. Keep only complete lines.
export function trimAppendLog(file) {
  let fd;
  try {
    if (fs.statSync(file).size <= 4 * 1024 * 1024) return;
    fd = fs.openSync(file, "r+");
    const { size } = fs.fstatSync(fd);
    const tail = Buffer.allocUnsafe(256 * 1024 + 1);
    if (size <= tail.length || fs.readSync(fd, tail, 0, tail.length, size - tail.length) !== tail.length) return;
    const first = tail.indexOf(10);
    const last = tail.lastIndexOf(10);
    const kept = tail.subarray(first + 1, last + 1);
    if (fs.fstatSync(fd).size !== size) return;
    fs.writeSync(fd, kept, 0, kept.length, 0);
    fs.ftruncateSync(fd, kept.length);
  } catch {} finally {
    if (fd !== undefined) try { fs.closeSync(fd); } catch {}
  }
}
