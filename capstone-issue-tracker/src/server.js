/**
 * HTTP server entrypoint for the Full-Stack Internship Issue Tracker capstone.
 */
const http = require("node:http");
const { DEFAULT_DB_FILE, DEFAULT_PORT, PUBLIC_DIR, SEED_DB_FILE } = require("./config");
const { createRequestHandler } = require("./router");
const { TaskStore } = require("./store");

/**
 * Create a configured Node HTTP server wired to the JSON task store and static assets.
 */
function createAppServer({ dbFile = DEFAULT_DB_FILE, seedFile = SEED_DB_FILE, publicDir = PUBLIC_DIR } = {}) {
  const store = new TaskStore(dbFile, seedFile);
  const handler = createRequestHandler({ store, publicDir });
  const server = http.createServer(handler);
  return { server, store };
}

if (require.main === module) {
  const { server } = createAppServer();
  server.listen(DEFAULT_PORT, () => {
    console.log(`Internship Issue Tracker running at http://localhost:${DEFAULT_PORT}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

module.exports = { createAppServer };
