const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");
const { createAppServer } = require("../src/server");

test("REST API handles full CRUD lifecycle and validation errors", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cap-api-"));
  const { server } = createAppServer({ dbFile: path.join(dir, "tasks.json"), seedFile: null });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  t.after(() => {
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  const health = await fetch(`${baseUrl}/api/health`).then((r) => r.json());
  assert.equal(health.status, "ok");

  const badRes = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{bad-json",
  });
  assert.equal(badRes.status, 400);

  const createRes = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Verify Express router", priority: "high", assignee: "Aditya" }),
  });
  assert.equal(createRes.status, 201);
  const created = (await createRes.json()).task;

  const patchRes = await fetch(`${baseUrl}/api/tasks/${created.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "done" }),
  });
  assert.equal(patchRes.status, 200);
  assert.equal((await patchRes.json()).task.status, "done");

  const delRes = await fetch(`${baseUrl}/api/tasks/${created.id}`, { method: "DELETE" });
  assert.equal(delRes.status, 200);
});
