const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");
const { TaskStore } = require("../src/store");

test("TaskStore performs CRUD, filtering, and stats aggregation", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cap-store-"));
  const store = new TaskStore(path.join(dir, "tasks.json"));

  const t1 = store.create({ title: "Implement Express routes", priority: "high", assignee: "Aditya" });
  const t2 = store.create({ title: "Write CSS layout", priority: "low", status: "done" });

  assert.equal(store.list().length, 2);
  assert.equal(store.list({ priority: "high" }).length, 1);
  assert.equal(store.list({ q: "express" })[0].id, t1.id);

  const updated = store.update(t1.id, { status: "in_progress" });
  assert.equal(updated.status, "in_progress");

  const stats = store.getStats();
  assert.equal(stats.total, 2);
  assert.equal(stats.byStatus.in_progress, 1);
  assert.equal(stats.byStatus.done, 1);

  assert.equal(store.remove(t2.id), true);
  assert.equal(store.list().length, 1);
  fs.rmSync(dir, { recursive: true, force: true });
});
