const test = require("node:test");
const assert = require("node:assert/strict");
const { validateCreateTask, validatePatchTask } = require("../src/validator");

test("validator accepts valid task payload and normalizes defaults", () => {
  const clean = validateCreateTask({ title: "Build Express API", priority: "HIGH" });
  assert.equal(clean.title, "Build Express API");
  assert.equal(clean.priority, "high");
  assert.equal(clean.status, "open");
  assert.equal(clean.assignee, "Unassigned");
});

test("validator rejects short titles and invalid priorities", () => {
  assert.throws(() => validateCreateTask({ title: "ab" }), /between 3 and 120/);
  assert.throws(() => validateCreateTask({ title: "Valid title", priority: "urgent" }), /Priority must be/);
  assert.throws(() => validatePatchTask({}), /at least one updatable field/);
});
