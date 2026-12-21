import fs from "node:fs/promises";
import path from "node:path";

// Bound both outstanding filesystem requests and the number of live file buffers.
async function visitTranscripts(root, visit) {
  const dirs = await fs.readdir(root, { withFileTypes: true }).catch(() => []);
  let cursor = 0;
  async function worker() {
    while (cursor < dirs.length) {
      const dir = dirs[cursor++];
      if (!dir.isDirectory() && !dir.isSymbolicLink()) continue;
      const file = path.join(root, dir.name, ".system_generated", "logs", "transcript.jsonl");
      const stat = await fs.stat(file).catch(() => null);
      if (stat?.isFile()) await visit(file, stat);
    }
  }
  await Promise.all(Array.from({ length: Math.min(8, dirs.length) }, worker));
}

async function readLastEntry(file, size) {
  if (!size) return null;
  const handle = await fs.open(file, "r");
  try {
    for (let length = Math.min(size, 24576); ; length = Math.min(size, length * 2, 262144)) {
      const buf = Buffer.allocUnsafe(length);
      const { bytesRead } = await handle.read(buf, 0, length, size - length);
      const text = buf.toString("utf8", 0, bytesRead).trimEnd();
      try {
        return JSON.parse(text.slice(text.lastIndexOf("\n") + 1));
      } catch {
        if (length >= size || length >= 262144) return null;
      }
    }
  } finally {
    await handle.close();
  }
}

export function createTranscriptReader(root) {
  let latest, nextScanAt = 0, polling, stats, counting;

  async function readLatest() {
    let file = latest?.file;
    let stat;
    if (!file && Date.now() < nextScanAt) return null;
    if (file && Date.now() < nextScanAt) stat = await fs.stat(file).catch(() => null);
    if (!stat) {
      await visitTranscripts(root, (candidate, metadata) => {
        if (!stat || metadata.mtimeMs > stat.mtimeMs) {
          file = candidate;
          stat = metadata;
        }
      });
      // Keep sampling the active file at the original 800 ms cadence.
      nextScanAt = Date.now() + 3000;
    }
    if (!stat) {
      latest = undefined;
      return null;
    }
    const { mtimeMs, size } = stat;
    if (latest?.file === file && latest.mtimeMs === mtimeMs && latest.size === size) return latest;
    const entry = await readLastEntry(file, size);
    latest = { file, mtimeMs, size, entry };
    return latest;
  }

  async function countToday(dateKey, startOfDay) {
    let conversations = 0;
    let turns = 0;
    await visitTranscripts(root, async (file, stat) => {
      if (stat.mtimeMs < startOfDay) return;
      conversations++;
      if (stat.size > 1024 * 1024) {
        turns += Math.max(1, Math.round(stat.size / 18000));
      } else {
        const raw = await fs.readFile(file, "utf8").catch(() => "");
        turns += raw.match(/"type"\s*:\s*"USER_INPUT"/g)?.length || 1;
      }
    });
    stats = { dateKey, conversations, turns, updatedAt: Date.now() };
    return stats;
  }

  return {
    latest() {
      return polling ??= readLatest().finally(() => { polling = null; });
    },
    today() {
      const d = new Date();
      const dateKey = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0")].join("-");
      if (stats?.dateKey === dateKey && Date.now() - stats.updatedAt < 30000) return Promise.resolve(stats);
      return counting ??= countToday(dateKey, d.setHours(0, 0, 0, 0)).finally(() => { counting = null; });
    },
  };
}
