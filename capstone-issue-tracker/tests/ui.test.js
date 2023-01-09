const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");
const { SEED_DB_FILE } = require("../src/config");
const { createAppServer } = require("../src/server");

test("Server serves frontend HTML dashboard and seeded stats", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cap-ui-"));
  const { server } = createAppServer({ dbFile: path.join(dir, "tasks.json"), seedFile: SEED_DB_FILE });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  t.after(() => {
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  const html = await fetch(`${baseUrl}/`).then((r) => r.text());
  assert.match(html, /Internship Issue &amp; Sprint Tracker/);

  const stats = await fetch(`${baseUrl}/api/stats`).then((r) => r.json());
  assert.equal(stats.total, 4);
});
