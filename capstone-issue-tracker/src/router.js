const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Request payload exceeds 1MB limit."));
      }
    });
    req.on("end", () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (_err) {
        reject(new Error("Malformed JSON request body."));
      }
    });
    req.on("error", reject);
  });
}

function createRequestHandler({ store, publicDir }) {
  return async (req, res) => {
    if (req.method === "OPTIONS") {
      sendJson(res, 204, {});
      return;
    }

    const parsedUrl = new URL(req.url || "/", "http://localhost");
    const pathname = parsedUrl.pathname;

    try {
      if (req.method === "GET" && pathname === "/api/health") {
        sendJson(res, 200, { status: "ok", service: "internship-issue-tracker", version: "1.0.0" });
        return;
      }

      if (req.method === "GET" && pathname === "/api/stats") {
        sendJson(res, 200, store.getStats());
        return;
      }

      if (req.method === "GET" && pathname === "/api/tasks") {
        const tasks = store.list({
          status: parsedUrl.searchParams.get("status") || "",
          priority: parsedUrl.searchParams.get("priority") || "",
          q: parsedUrl.searchParams.get("q") || "",
        });
        sendJson(res, 200, { count: tasks.length, tasks });
        return;
      }

      if (req.method === "POST" && pathname === "/api/tasks") {
        const body = await readJsonBody(req);
        const created = store.create(body);
        sendJson(res, 201, { task: created });
        return;
      }

      const taskMatch = pathname.match(/^\/api\/tasks\/([a-zA-Z0-9_-]+)$/);
      if (taskMatch) {
        const id = taskMatch[1];
        if (req.method === "GET") {
          const found = store.getById(id);
          if (!found) return sendJson(res, 404, { error: "Task not found" });
          return sendJson(res, 200, { task: found });
        }
        if (req.method === "PATCH") {
          const body = await readJsonBody(req);
          const updated = store.update(id, body);
          if (!updated) return sendJson(res, 404, { error: "Task not found" });
          return sendJson(res, 200, { task: updated });
        }
        if (req.method === "DELETE") {
          const removed = store.remove(id);
          if (!removed) return sendJson(res, 404, { error: "Task not found" });
          return sendJson(res, 200, { deleted: true, id });
        }
      }

      if (pathname.startsWith("/api/")) {
        sendJson(res, 404, { error: "API route not found" });
        return;
      }

      const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
      const safePath = path.normalize(path.join(publicDir, relPath));
      if (!safePath.startsWith(publicDir) || !fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }

      const ext = path.extname(safePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
      fs.createReadStream(safePath).pipe(res);
    } catch (err) {
      const status = /malformed|must be|between|at least|too large/i.test(err.message) ? 400 : 500;
      sendJson(res, status, { error: err.message });
    }
  };
}

module.exports = { createRequestHandler };
