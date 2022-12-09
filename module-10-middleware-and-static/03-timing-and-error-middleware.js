const express = require("express");
const app = express();

function requestTimer(req, res, next) {
  const started = Date.now();
  res.on("finish", () => {
    const elapsedMs = Date.now() - started;
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${elapsedMs}ms)`);
  });
  next();
}

function errorHandler(err, _req, res, _next) {
  console.error("Unhandled route error:", err.message);
  res.status(err.statusCode || 500).json({ error: err.message || "Internal server error" });
}

app.use(express.json());
app.use(requestTimer);
app.get("/ping", (_req, res) => res.json({ status: "pong" }));
app.use(errorHandler);

module.exports = { app, requestTimer, errorHandler };
