const test = require("node:test");
const assert = require("node:assert/strict");
const { TaskNotifier } = require("../module-08-events/task-notifier");

test("module-08 EventEmitter dispatches structured task notifications", () => {
  const notifier = new TaskNotifier();
  const seen = [];
  notifier.on("task:updated", (evt) => seen.push(evt));
  notifier.dispatch("Setup Express Routes", "done");
  assert.equal(seen.length, 1);
  assert.equal(seen[0].taskTitle, "Setup Express Routes");
  assert.equal(seen[0].status, "done");
});
