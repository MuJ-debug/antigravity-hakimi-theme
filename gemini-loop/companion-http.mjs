import http from "node:http";

const MAX_BODY_BYTES = 32 * 1024;
const MAX_EVENT_STREAMS = 64;
const MAX_QUEUED_BYTES = 256 * 1024;

export function companionPort(raw = process.env.HAKIMI_PORT) {
  const value = String(raw ?? "").trim();
  if (!value) return 19829;
  const port = Number(value);
  if (!/^\d{1,5}$/.test(value) || port < 1 || port > 65535) throw new Error("Invalid HAKIMI_PORT");
  return port;
}

export class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Accept only origin-form requests to this listener. Native clients omit Origin.
// Sandboxed pages can also send "null", so opaque workbenches get a per-run key via CDP.
export function localRequestUrl(req, port, workbenchKey) {
  const host = req.headers.host?.toLowerCase();
  const suffix = ":" + port;
  if (!["localhost", "127.0.0.1", "[::1]"].some(name =>
    host === name + suffix || (port === 80 && host === name))) {
    throw new RequestError(403, "Untrusted host");
  }
  if (!/^\/(?![\/\\])/.test(req.url) || req.url.includes("\\")) {
    throw new RequestError(400, "Invalid request target");
  }
  const url = new URL(req.url, "http://127.0.0.1:" + port);
  const api = url.pathname.startsWith("/api/") || url.pathname === "/health" || req.method === "POST";
  const origin = req.headers.origin;
  if (origin === undefined) {
    if (api && req.headers["sec-fetch-site"] === "cross-site") {
      throw new RequestError(403, "Cross-site request");
    }
  } else if (origin === "null") {
    if (api && (!workbenchKey || url.searchParams.get("workbenchKey") !== workbenchKey)) {
      throw new RequestError(403, "Untrusted origin");
    }
  } else if (!/^(?:file|vscode-file|app|capacitor):\/\/[^/?#\s]*$/i.test(origin) &&
             !/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(origin)) {
    throw new RequestError(403, "Untrusted origin");
  }
  return url;
}

export async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      req.resume();
      throw new RequestError(413, "JSON body too large");
    }
    chunks.push(chunk);
  }
  if (!req.complete) throw new RequestError(400, "Incomplete request");
  const text = Buffer.concat(chunks, size).toString("utf8").trim();
  if (!text) return {};
  try {
    const value = JSON.parse(text);
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
  } catch {}
  throw new RequestError(400, "Expected a JSON object");
}

export function createEventStreamHub() {
  const clients = new Map();
  let heartbeat;

  function remove(res) {
    const onDisconnect = clients.get(res);
    if (!clients.delete(res)) return;
    if (!clients.size) {
      clearInterval(heartbeat);
      heartbeat = undefined;
    }
    onDisconnect?.();
  }

  function write(chunk) {
    for (const res of clients.keys()) {
      try {
        // Allow short bursts. Drop stalled connections so EventSource can resubscribe
        // and receive a fresh snapshot instead of queuing an unbounded event history.
        if (!res.destroyed && !res.writableEnded && res.writableLength < MAX_QUEUED_BYTES) {
          res.write(chunk);
          continue;
        }
      } catch {}
      remove(res);
      res.destroy();
    }
  }

  return {
    get size() { return clients.size; },
    subscribe(res, onDisconnect) {
      if (clients.size >= MAX_EVENT_STREAMS) throw new RequestError(503, "Too many event streams");
      clients.set(res, onDisconnect);
      res.once("close", () => remove(res));
      res.once("error", () => {
        remove(res);
        res.destroy();
      });
      heartbeat ??= setInterval(() => write(": ping\n\n"), 20000);
    },
    broadcast(name, data) {
      if (!clients.size) return;
      write("event: " + name + "\ndata: " + JSON.stringify(data) + "\n\n");
    },
    close() {
      for (const res of clients.keys()) res.destroy();
      clients.clear();
      clearInterval(heartbeat);
      heartbeat = undefined;
    },
  };
}

// Also used by the detached Windows restart helper. An arbitrary HTTP 200 is
// insufficient. Never follow redirects or wait indefinitely for a partial body.
export function probeCompanion(port) {
  return new Promise((resolve) => {
    const request = http.get({ host: "127.0.0.1", port, path: "/health", agent: false,
      signal: AbortSignal.timeout(1500) }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => {
        body += chunk;
        if (body.length > 256 * 1024) res.destroy();
      });
      res.on("end", () => {
        try {
          const info = JSON.parse(body);
          if (res.statusCode === 200 && info.ok === true && typeof info.version === "string" && info.version.trim() &&
              info.platform === process.platform && typeof info.cdpConnected === "boolean" &&
              ["native", "embedded"].includes(info.petHostMode) &&
              Number.isSafeInteger(info.pid) && info.pid > 0) return resolve(info);
        } catch {}
        resolve(null);
      });
      res.on("close", () => resolve(null));
      res.on("error", () => resolve(null));
    });
    request.on("error", () => resolve(null));
  });
}
